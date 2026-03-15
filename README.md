# ENDIAMA – Sistema de Avaliação de Desempenho 360°

Sistema web corporativo para gestão e avaliação de desempenho dos colaboradores da **Empresa Nacional de Diamantes de Angola (ENDIAMA E.P.)** através do modelo de avaliação **360 graus**.

---

## 🏢 Visão Geral

O sistema permite à ENDIAMA gerir a avaliação de desempenho dos seus colaboradores com transparência, métricas e inteligência analítica.

### Funcionalidades Principais

- **Avaliação 360°** – Autoavaliação, Gestor, Colegas, Subordinados e RH
- **Dashboard Executivo** – KPIs, gráficos e indicadores de desempenho
- **Análise com IA** – Resumos automáticos, identificação de talentos e recomendações
- **Relatórios** – Individual, por departamento, ranking, top talentos
- **Exportação** – PDF e Excel
- **4 Perfis de Utilizador** – Administrador, RH, Gestor, Colaborador
- **Gestão de Ciclos** – Criação e monitorização de ciclos de avaliação

---

## 🚀 Iniciar o Projeto

### Pré-requisitos
- Node.js 18+
- npm ou yarn

### Instalação

```bash
npm install
npm run dev
```

Aceda em: [http://localhost:3000](http://localhost:3000)

---

## 🔐 Contas de Demonstração

| Perfil        | Email                              | Senha    |
|---------------|------------------------------------|----------|
| Administrador | antonio.gomes@endiama.ao           | demo1234 |
| RH            | maria.fernanda@endiama.ao          | demo1234 |
| Gestor        | carlos.baptista@endiama.ao         | demo1234 |
| Colaborador   | joao.sebastiao@endiama.ao          | demo1234 |

---

## 📱 Páginas do Sistema

| Rota             | Descrição                                |
|------------------|------------------------------------------|
| `/`              | Login                                    |
| `/dashboard`     | Dashboard Executivo                      |
| `/colaboradores` | Gestão de Colaboradores                  |
| `/departamentos` | Gestão de Departamentos                  |
| `/formularios`   | Formulários e Critérios de Avaliação     |
| `/avaliacoes`    | Ciclos de Avaliação e Submissão          |
| `/relatorios`    | Relatórios, Rankings e Análise de IA     |
| `/configuracoes` | Configurações do Sistema                 |

---

## 🎨 Design

- **Cor institucional**: Verde ENDIAMA `#0B7A4B`
- **Interface**: Moderna, corporativa, responsiva
- **Estilo**: Similar a Power BI / SAP
- **Componentes**: Sidebar, Cards, Gráficos interativos (Recharts)

---

## ⚖️ Motor de Avaliação 360°

| Tipo de Avaliador  | Peso |
|--------------------|------|
| Autoavaliação      | 10%  |
| Gestor             | 40%  |
| Colegas            | 25%  |
| Subordinados       | 15%  |
| RH                 | 10%  |

---

## 🤖 Análise com Inteligência Artificial

O módulo **ENDIAMA Intelligence** gera automaticamente:
- Resumo do desempenho
- Identificação de pontos fortes
- Áreas de melhoria
- Recomendações de formação
- Classificação de talento (Alto Potencial / Sólido / A Desenvolver / Crítico)

---

## 🛠 Tecnologias

| Camada   | Tecnologia              |
|----------|-------------------------|
| Frontend | Next.js 14 + TypeScript |
| Estilos  | Tailwind CSS            |
| Gráficos | Recharts                |
| Icons    | Lucide React            |
| Backend  | Supabase (PostgreSQL)   |

---

## 📊 Critérios de Avaliação

1. Competência Técnica (20%)
2. Produtividade (20%)
3. Trabalho em Equipa (15%)
4. Comunicação (15%)
5. Liderança (10%)
6. Compromisso Organizacional (10%)
7. Inovação (10%)

Escala: **1 a 5** (Muito Baixo → Excelente)

---

© 2025 ENDIAMA E.P. – Empresa Nacional de Diamantes de Angola. Todos os direitos reservados.
