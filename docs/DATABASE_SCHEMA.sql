-- ============================================================
-- PORTAL MINEIRO – Database Schema
-- ENDIAMA E.P. – Sistema de Monitorização Mineira
-- PostgreSQL 16
-- ============================================================

-- ─── Extensions ───────────────────────────────────────────
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";   -- full-text search
CREATE EXTENSION IF NOT EXISTS "timescaledb"; -- time-series (if available)

-- ─── Schema ───────────────────────────────────────────────
CREATE SCHEMA IF NOT EXISTS portal;
SET search_path TO portal, public;

-- ─── 1. USERS ─────────────────────────────────────────────
CREATE TABLE portal.users (
  id            UUID          PRIMARY KEY DEFAULT uuid_generate_v4(),
  name          VARCHAR(150)  NOT NULL,
  email         VARCHAR(200)  NOT NULL UNIQUE,
  password_hash VARCHAR(255)  NOT NULL,
  role          VARCHAR(20)   NOT NULL CHECK (role IN ('admin','gestor','analista','utilizador')),
  department    VARCHAR(100),
  active        BOOLEAN       NOT NULL DEFAULT TRUE,
  last_login    TIMESTAMPTZ,
  created_at    TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE TABLE portal.permissions (
  id       UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id  UUID        NOT NULL REFERENCES portal.users(id) ON DELETE CASCADE,
  module   VARCHAR(50) NOT NULL,
  actions  TEXT[]      NOT NULL DEFAULT '{"read"}'  -- ['read','write','delete','export']
);

CREATE TABLE portal.sessions (
  id          UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID        NOT NULL REFERENCES portal.users(id) ON DELETE CASCADE,
  token_hash  VARCHAR(255) NOT NULL,
  ip_address  INET,
  user_agent  TEXT,
  expires_at  TIMESTAMPTZ NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── 2. MINES ─────────────────────────────────────────────
CREATE TABLE portal.mines (
  id                 UUID          PRIMARY KEY DEFAULT uuid_generate_v4(),
  name               VARCHAR(100)  NOT NULL,
  code               VARCHAR(10)   NOT NULL UNIQUE,
  province           VARCHAR(100)  NOT NULL,
  type               VARCHAR(30)   NOT NULL CHECK (type IN ('Kimberlítica','Aluvionar','Primária')),
  status             VARCHAR(20)   NOT NULL CHECK (status IN ('active','maintenance','suspended')),
  capacity_per_day   INTEGER       NOT NULL,           -- carats/day
  manager            VARCHAR(150),
  workforce          INTEGER,
  area_ha            NUMERIC(10,2),
  operational_since  DATE,
  latitude           NUMERIC(9,6),
  longitude          NUMERIC(9,6),
  created_at         TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at         TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

-- ─── 3. PRODUCTION ────────────────────────────────────────
CREATE TABLE portal.production_records (
  id                   BIGSERIAL     PRIMARY KEY,
  mine_id              UUID          NOT NULL REFERENCES portal.mines(id),
  date                 DATE          NOT NULL,
  shift                SMALLINT      NOT NULL DEFAULT 1 CHECK (shift IN (1,2,3)),
  carats               NUMERIC(12,2) NOT NULL DEFAULT 0,
  gem_quality_pct      NUMERIC(5,2),                   -- % gem-grade diamonds
  revenue_usd          NUMERIC(15,2) NOT NULL DEFAULT 0,
  opex_usd             NUMERIC(15,2) NOT NULL DEFAULT 0,
  equipment_util_pct   NUMERIC(5,2),
  created_at           TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  UNIQUE (mine_id, date, shift)
);

-- Hypertable for TimescaleDB (uncomment if TimescaleDB is installed)
-- SELECT create_hypertable('portal.production_records', 'date');

CREATE INDEX idx_production_mine_date ON portal.production_records(mine_id, date DESC);
CREATE INDEX idx_production_date ON portal.production_records(date DESC);

-- Daily production aggregate (materialized view)
CREATE MATERIALIZED VIEW portal.production_daily AS
  SELECT
    mine_id,
    date,
    SUM(carats)             AS total_carats,
    AVG(gem_quality_pct)    AS avg_gem_pct,
    SUM(revenue_usd)        AS total_revenue,
    SUM(opex_usd)           AS total_opex,
    SUM(revenue_usd) - SUM(opex_usd) AS margin,
    AVG(equipment_util_pct) AS avg_util_pct
  FROM portal.production_records
  GROUP BY mine_id, date
WITH NO DATA;

CREATE UNIQUE INDEX ON portal.production_daily(mine_id, date);
REFRESH MATERIALIZED VIEW CONCURRENTLY portal.production_daily;

-- ─── 4. EQUIPMENT ─────────────────────────────────────────
CREATE TABLE portal.equipment (
  id                UUID         PRIMARY KEY DEFAULT uuid_generate_v4(),
  name              VARCHAR(200) NOT NULL,
  type              VARCHAR(100) NOT NULL,
  model             VARCHAR(100),
  mine_id           UUID         NOT NULL REFERENCES portal.mines(id),
  status            VARCHAR(20)  NOT NULL CHECK (status IN ('operational','maintenance','breakdown')),
  utilization_pct   NUMERIC(5,2),
  last_maintenance  DATE,
  next_maintenance  DATE,
  hours_operated    INTEGER      NOT NULL DEFAULT 0,
  sap_pm_order_id   VARCHAR(50),                        -- SAP PM reference
  created_at        TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE TABLE portal.maintenance_logs (
  id           UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  equipment_id UUID        NOT NULL REFERENCES portal.equipment(id),
  type         VARCHAR(50) NOT NULL CHECK (type IN ('preventive','corrective','breakdown')),
  description  TEXT,
  started_at   TIMESTAMPTZ NOT NULL,
  completed_at TIMESTAMPTZ,
  cost_usd     NUMERIC(12,2),
  technician   VARCHAR(150),
  sap_order_id VARCHAR(50)
);

-- ─── 5. INVENTORY ─────────────────────────────────────────
CREATE TABLE portal.inventory_snapshots (
  id                   BIGSERIAL     PRIMARY KEY,
  mine_id              UUID          NOT NULL REFERENCES portal.mines(id),
  snapshot_date        TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  rough_carats         NUMERIC(12,2) NOT NULL DEFAULT 0,
  processed_carats     NUMERIC(12,2) NOT NULL DEFAULT 0,
  rejected_carats      NUMERIC(12,2) NOT NULL DEFAULT 0,
  estimated_value_usd  NUMERIC(15,2),
  created_at           TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_inventory_mine ON portal.inventory_snapshots(mine_id, snapshot_date DESC);

-- ─── 6. ALERTS ────────────────────────────────────────────
CREATE TABLE portal.alerts (
  id            UUID         PRIMARY KEY DEFAULT uuid_generate_v4(),
  type          VARCHAR(30)  NOT NULL CHECK (type IN ('production','logistics','cost','equipment','safety')),
  severity      VARCHAR(20)  NOT NULL CHECK (severity IN ('low','medium','high','critical')),
  title         VARCHAR(300) NOT NULL,
  description   TEXT,
  mine_id       UUID         REFERENCES portal.mines(id),
  status        VARCHAR(20)  NOT NULL DEFAULT 'open' CHECK (status IN ('open','acknowledged','resolved')),
  assigned_to   UUID         REFERENCES portal.users(id),
  occurred_at   TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  acknowledged_at TIMESTAMPTZ,
  resolved_at   TIMESTAMPTZ,
  created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_alerts_status ON portal.alerts(status, severity);
CREATE INDEX idx_alerts_mine ON portal.alerts(mine_id, occurred_at DESC);

-- Alert rules (automated triggers)
CREATE TABLE portal.alert_rules (
  id          UUID         PRIMARY KEY DEFAULT uuid_generate_v4(),
  name        VARCHAR(200) NOT NULL,
  type        VARCHAR(30)  NOT NULL,
  condition   JSONB        NOT NULL,    -- { "field": "carats", "operator": "<", "threshold": 20000 }
  severity    VARCHAR(20)  NOT NULL,
  mine_id     UUID         REFERENCES portal.mines(id),  -- NULL = all mines
  active      BOOLEAN      NOT NULL DEFAULT TRUE,
  created_by  UUID         NOT NULL REFERENCES portal.users(id),
  created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- ─── 7. REPORTS ───────────────────────────────────────────
CREATE TABLE portal.reports (
  id          UUID         PRIMARY KEY DEFAULT uuid_generate_v4(),
  name        VARCHAR(300) NOT NULL,
  type        VARCHAR(30)  NOT NULL CHECK (type IN ('production','financial','operational','executive')),
  format      VARCHAR(10)  NOT NULL CHECK (format IN ('pdf','excel','csv')),
  period      VARCHAR(100),
  status      VARCHAR(20)  NOT NULL DEFAULT 'generating' CHECK (status IN ('generated','scheduled','generating')),
  file_path   TEXT,
  file_size   INTEGER,                  -- bytes
  created_by  UUID         NOT NULL REFERENCES portal.users(id),
  created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE TABLE portal.report_schedules (
  id            UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  report_type   VARCHAR(30) NOT NULL,
  format        VARCHAR(10) NOT NULL,
  cron_expr     VARCHAR(100) NOT NULL,  -- e.g. '0 7 * * 1' = Mondays at 07:00
  recipients    TEXT[],                 -- email list
  active        BOOLEAN     NOT NULL DEFAULT TRUE,
  last_run      TIMESTAMPTZ,
  next_run      TIMESTAMPTZ,
  created_by    UUID        NOT NULL REFERENCES portal.users(id)
);

-- ─── 8. AUDIT LOGS ────────────────────────────────────────
CREATE TABLE portal.audit_logs (
  id         BIGSERIAL    PRIMARY KEY,
  user_id    UUID         REFERENCES portal.users(id),
  user_name  VARCHAR(150),
  role       VARCHAR(20),
  action     VARCHAR(50)  NOT NULL,
  module     VARCHAR(50)  NOT NULL,
  details    TEXT,
  ip_address INET,
  user_agent TEXT,
  occurred_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_audit_user ON portal.audit_logs(user_id, occurred_at DESC);
CREATE INDEX idx_audit_module ON portal.audit_logs(module, occurred_at DESC);
CREATE INDEX idx_audit_action ON portal.audit_logs(action);

-- Partition by month for performance (PostgreSQL 16)
-- ALTER TABLE portal.audit_logs PARTITION BY RANGE (occurred_at);

-- ─── 9. SAP INTEGRATIONS ──────────────────────────────────
CREATE TABLE portal.sap_integrations (
  id            UUID         PRIMARY KEY DEFAULT uuid_generate_v4(),
  module        VARCHAR(10)  NOT NULL UNIQUE CHECK (module IN ('MM','PM','FI','CO','BI')),
  name          VARCHAR(200) NOT NULL,
  description   TEXT,
  status        VARCHAR(20)  NOT NULL DEFAULT 'disconnected' CHECK (status IN ('connected','disconnected','error','syncing')),
  endpoint      TEXT,
  version       VARCHAR(50),
  last_sync     TIMESTAMPTZ,
  records_sync  INTEGER      NOT NULL DEFAULT 0,
  updated_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE TABLE portal.sap_sync_logs (
  id            BIGSERIAL    PRIMARY KEY,
  module        VARCHAR(10)  NOT NULL,
  status        VARCHAR(20)  NOT NULL,
  records_in    INTEGER,
  records_out   INTEGER,
  error_msg     TEXT,
  started_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  completed_at  TIMESTAMPTZ
);

-- ─── 10. KPI SNAPSHOTS (cache table) ──────────────────────
CREATE TABLE portal.kpi_snapshots (
  id            BIGSERIAL     PRIMARY KEY,
  mine_id       UUID          REFERENCES portal.mines(id),  -- NULL = consolidated
  snapshot_date DATE          NOT NULL,
  metric        VARCHAR(100)  NOT NULL,
  value         NUMERIC(20,4) NOT NULL,
  unit          VARCHAR(30),
  created_at    TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX idx_kpi_unique ON portal.kpi_snapshots(mine_id, snapshot_date, metric);

-- ─── Useful views ─────────────────────────────────────────

-- Current mine status with latest production
CREATE VIEW portal.v_mine_status AS
  SELECT
    m.*,
    pd.total_carats,
    pd.total_revenue,
    pd.total_opex,
    pd.margin,
    pd.avg_util_pct,
    pd.avg_gem_pct,
    ROUND((pd.total_carats / NULLIF(m.capacity_per_day, 0) * 100), 1) AS production_pct
  FROM portal.mines m
  LEFT JOIN portal.production_daily pd
    ON pd.mine_id = m.id AND pd.date = CURRENT_DATE - 1;

-- Open alerts by severity
CREATE VIEW portal.v_open_alerts AS
  SELECT
    a.*,
    m.name AS mine_name,
    m.code AS mine_code
  FROM portal.alerts a
  LEFT JOIN portal.mines m ON m.id = a.mine_id
  WHERE a.status IN ('open', 'acknowledged')
  ORDER BY
    CASE a.severity WHEN 'critical' THEN 1 WHEN 'high' THEN 2 WHEN 'medium' THEN 3 ELSE 4 END,
    a.occurred_at DESC;

-- ─── Seed: Initial data ───────────────────────────────────

-- SAP modules initial setup
INSERT INTO portal.sap_integrations (module, name, description, endpoint, version, status) VALUES
  ('MM', 'SAP MM – Gestão de Materiais',  'Stocks, compras e fornecedores',             'https://sap-erp.endiama.ao/api/mm/v2', 'SAP ECC 6.0',    'connected'),
  ('PM', 'SAP PM – Manutenção',           'Ordens de manutenção e equipamentos',         'https://sap-erp.endiama.ao/api/pm/v2', 'SAP ECC 6.0',    'connected'),
  ('FI', 'SAP FI – Finanças',             'Contabilidade financeira e reconciliação',    'https://sap-erp.endiama.ao/api/fi/v2', 'SAP S/4HANA',    'connected'),
  ('CO', 'SAP CO – Controladoria',        'Centros de custo e controlo orçamental',     'https://sap-erp.endiama.ao/api/co/v2', 'SAP S/4HANA',    'connected'),
  ('BI', 'SAP BI – Business Intelligence','Cubos OLAP e dashboards analíticos',          'https://sap-bi.endiama.ao/api/bw/v1',  'SAP BW/4HANA',   'error')
ON CONFLICT (module) DO NOTHING;

-- Alert rules
INSERT INTO portal.alert_rules (name, type, condition, severity, active, created_by)
SELECT
  'Queda de Produção > 20%',
  'production',
  '{"field": "production_pct", "operator": "<", "threshold": 80}'::jsonb,
  'high',
  TRUE,
  id
FROM portal.users WHERE role = 'admin' LIMIT 1;
