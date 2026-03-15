# Portal Mineiro – Arquitectura do Sistema
## ENDIAMA E.P. – Plataforma Corporativa de Monitorização Mineira

---

## 1. Visão Geral da Arquitectura

```
┌─────────────────────────────────────────────────────────────────────┐
│                         PORTAL MINEIRO                               │
│                    Plataforma Corporativa ENDIAMA                    │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────┐    HTTPS/REST    ┌─────────────────┐
│   Browser   │◄────────────────►│   Next.js 14    │
│  Chrome /   │                  │   (Frontend)     │
│  Firefox /  │                  │   SSR + CSR      │
│  Edge       │                  │   Port: 3000     │
└─────────────┘                  └────────┬────────┘
                                          │ API REST
                                          ▼
                                 ┌─────────────────┐
                                 │   NestJS 10     │
                                 │   (Backend API) │
                                 │   Port: 4000     │
                                 └────────┬────────┘
                                          │
                    ┌─────────────────────┼─────────────────────┐
                    │                     │                      │
                    ▼                     ▼                      ▼
           ┌──────────────┐    ┌──────────────────┐    ┌──────────────┐
           │  PostgreSQL  │    │   Redis Cache    │    │  SAP ERP    │
           │  (Primary DB)│    │   (Sessions /    │    │  Connectors  │
           │  Port: 5432  │    │    KPI Cache)    │    │  SAP MM/PM/ │
           └──────────────┘    └──────────────────┘    │  FI/CO/BI   │
                                                        └──────────────┘
```

---

## 2. Módulos do Sistema

### Frontend (Next.js 14 + TypeScript + Tailwind CSS)

```
/portal
├── /login                    → Autenticação SSO/OAuth
├── /dashboard                → Dashboard Executivo
├── /operacoes                → Monitorização Operacional
├── /minas/[id]               → Detalhe da Mina (drill-down)
├── /alertas                  → Gestão de Alertas Inteligentes
├── /relatorios               → Relatórios Automáticos (PDF/Excel/CSV)
├── /utilizadores             → Gestão de Utilizadores e Perfis
├── /auditoria                → Histórico e Auditoria
├── /sap                      → Integração SAP
└── /configuracoes            → Configurações do Sistema
```

### Backend (NestJS 10 + TypeScript)

```
/src
├── auth/                     → JWT, OAuth, SSO, RBAC
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   ├── jwt.strategy.ts
│   └── roles.guard.ts
├── users/                    → CRUD de Utilizadores
├── mines/                    → API de Minas
├── production/               → Dados de Produção
├── alerts/                   → Motor de Alertas
├── reports/                  → Geração de Relatórios
├── audit/                    → Auditoria de Eventos
├── sap/                      → Conectores SAP
│   ├── sap-mm.connector.ts   → Materiais
│   ├── sap-pm.connector.ts   → Manutenção
│   ├── sap-fi.connector.ts   → Finanças
│   ├── sap-co.connector.ts   → Controladoria
│   └── sap-bi.connector.ts   → Business Intelligence
└── common/                   → Guards, Interceptors, DTOs
```

---

## 3. Perfis e Permissões (RBAC)

| Perfil       | Dashboard | Operações | Alertas | Relatórios | Utilizadores | Auditoria | SAP | Config |
|:-------------|:---------:|:---------:|:-------:|:----------:|:------------:|:---------:|:---:|:------:|
| Admin        | ✅ RW     | ✅ RW     | ✅ RW   | ✅ RWE     | ✅ RWD       | ✅ R      | ✅  | ✅ RW  |
| Gestor       | ✅ RE     | ✅ R      | ✅ R    | ✅ RE      | ❌           | ❌        | ✅ R| ❌     |
| Analista     | ✅ R      | ✅ RW     | ✅ RW   | ✅ RWE     | ❌           | ❌        | ❌  | ❌     |
| Utilizador   | ✅ R      | ✅ R      | ❌      | ❌         | ❌           | ❌        | ❌  | ❌     |

**R** = Read · **W** = Write · **E** = Export · **D** = Delete

---

## 4. Tecnologias

| Camada         | Tecnologia              | Versão  |
|:---------------|:------------------------|:--------|
| Frontend       | Next.js + React         | 14.x    |
| Linguagem      | TypeScript              | 5.x     |
| Estilos        | Tailwind CSS            | 3.x     |
| Gráficos       | Recharts                | 2.x     |
| Icons          | Lucide React            | 0.4x    |
| Backend        | NestJS                  | 10.x    |
| ORM            | TypeORM                 | 0.3.x   |
| Base de dados  | PostgreSQL              | 16.x    |
| Cache          | Redis                   | 7.x     |
| Auth           | Passport + JWT          | -       |
| SAP Connector  | node-rfc / SAP RFC SDK  | -       |
| PDF Export     | jsPDF + AutoTable       | 2.x     |
| Excel Export   | xlsx (SheetJS)          | 0.18    |
| ETL            | Apache NiFi             | 1.x     |
| Deploy         | Docker + K8s            | -       |

---

## 5. Fluxo de Autenticação

```
Browser → POST /api/auth/login
        ← 200 OK { accessToken, refreshToken, user }

Browser → GET /api/xxx  (Authorization: Bearer <token>)
        ← 200 OK { data }

Token Refresh:
Browser → POST /api/auth/refresh { refreshToken }
        ← 200 OK { accessToken }
```

**JWT Claims:**
```json
{
  "sub": "uuid-user-id",
  "email": "user@endiama.ao",
  "role": "gestor",
  "permissions": ["dashboard:read", "reports:export"],
  "iat": 1710000000,
  "exp": 1710086400
}
```

---

## 6. Integração SAP

### Módulos Integrados

| Módulo SAP | Dados Extraídos                        | Frequência |
|:-----------|:---------------------------------------|:-----------|
| SAP MM     | Stocks materiais, ordens de compra     | 4h         |
| SAP PM     | Ordens manutenção, estado equipamentos | 2h         |
| SAP FI     | Contabilidade, pagamentos, receitas    | 1h         |
| SAP CO     | Centros de custo, orçamentos, desvios  | 4h         |
| SAP BI     | Cubos OLAP, relatórios agregados       | 24h        |

### Conectores Técnicos

1. **REST API** – OAuth2 / token-based para SAP S/4HANA Cloud
2. **RFC/BAPI** – Chamadas remotas via `node-rfc` para SAP ECC
3. **IDoc** – Documentos electrónicos via Middleware (SAP PI/PO)
4. **OData** – SAP Gateway / Fiori services

---

## 7. Infraestrutura Cloud-Ready

```yaml
# docker-compose.yml (simplificado)
services:
  frontend:
    image: portal-mineiro-web:latest
    ports: ["3000:3000"]

  backend:
    image: portal-mineiro-api:latest
    ports: ["4000:4000"]
    env_file: .env.production

  postgres:
    image: postgres:16-alpine
    volumes: ["pgdata:/var/lib/postgresql/data"]

  redis:
    image: redis:7-alpine
```

**Requisitos de Infraestrutura:**
- CPU: 4 vCPUs mínimo (backend)
- RAM: 8 GB mínimo
- Disco: 500 GB SSD (dados históricos)
- Rede: MPLS/VPN para conectividade SAP
- SSL/TLS obrigatório (HTTPS)
- Backup diário para storage object (Azure Blob / AWS S3)

---

## 8. Segurança

- **HTTPS/TLS 1.3** em todos os endpoints
- **JWT** com expiração de 8h + refresh token de 30d
- **RBAC** granular por módulo e acção
- **Rate limiting**: 100 req/min por utilizador
- **CSRF protection** via same-site cookies
- **SQL injection**: Prevenido por TypeORM parameterized queries
- **Auditoria completa**: Todos os acessos e alterações registados
- **Encriptação em repouso**: PostgreSQL TDE (Transparent Data Encryption)
- **Headers de segurança**: HSTS, CSP, X-Frame-Options via NestJS Helmet
