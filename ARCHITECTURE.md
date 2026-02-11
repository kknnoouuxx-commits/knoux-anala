# 🏗️ Architecture & Code Structure - KNOUX

## 📐 System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENT LAYER                         │
│                                                       │
│  ┌────────────────────────────────────────┐          │
│  │         React 19 Frontend               │          │
│  │  • TypeScript Components                │          │
│  │  • Zustand State Management             │          │
│  │  • Tailwind CSS Styling                │          │
│  │  • Framer Motion Animations            │          │
│  └────────────────────────────────────────┘          │
│              ↓                                       │
│  ┌────────────────────────────────────────┐          │
│  │    Vite Build Tool & Dev Server         │          │
│  │  • Hot Module Replacement (HMR)         │          │
│  │  • Optimized production builds          │          │
│  └────────────────────────────────────────┘          │
│                                                       │
└─────────────────────────────────────────────────────────┘
                        ↓↑ (API)
┌─────────────────────────────────────────────────────────┐
│                    API LAYER (REST)                     │
│                                                       │
│  ┌────────────────────────────────────────┐          │
│  │      NestJS Backend Framework           │          │
│  │  • Modular Architecture                │          │
│  │  • Dependency Injection                │          │
│  │  • TypeScript Native                   │          │
│  └────────────────────────────────────────┘          │
│                                                       │
│  Endpoints:                                         │
│  • POST   /api/projects/upload                      │
│  • GET    /api/projects/:id                         │
│  • GET    /api/analysis/:projectId                  │
│  • POST   /api/sonnar/scan                          │
│  • GET    /api/reports/:projectId/pdf               │
│                                                       │
└─────────────────────────────────────────────────────────┘
                        ↓↑
┌─────────────────────────────────────────────────────────┐
│                  SERVICE LAYER                          │
│                                                       │
│  ┌────────────────────────────────────────┐          │
│  │    Business Logic & Analyzers          │          │
│  │  • CodeAnalyzer                        │          │
│  │  • DependencyChecker                   │          │
│  │  • SecurityScanner                     │          │
│  │  • SonnarAIEngine                      │          │
│  └────────────────────────────────────────┘          │
│                                                       │
└─────────────────────────────────────────────────────────┘
                        ↓↑
┌─────────────────────────────────────────────────────────┐
│                    DATA LAYER                           │
│                                                       │
│  ┌─────────────────┐  ┌──────────────┐              │
│  │   PostgreSQL    │  │    Redis     │              │
│  │    Database     │  │    Cache     │              │
│  │  • Projects     │  │  • Sessions  │              │
│  │  • Analysis     │  │  • Metrics   │              │
│  │  • Users        │  │  • Locks     │              │
│  └─────────────────┘  └──────────────┘              │
│                                                       │
└─────────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

```
knoux-anala/
│
├─ 📦 Frontend (React + TypeScript + Tailwind)
│  ├─ src/
│  │  ├─ components/          (React Components)
│  │  │  ├─ dashboard/
│  │  │  │  ├─ ProjectSummary.tsx
│  │  │  │  ├─ ProjectDNA.tsx
│  │  │  │  ├─ ProjectScore.tsx
│  │  │  │  └─ ProgressRings.tsx
│  │  │  ├─ analysis/
│  │  │  │  ├─ FolderTree.tsx
│  │  │  │  ├─ LanguageChart.tsx
│  │  │  │  └─ EntryPoints.tsx
│  │  │  ├─ heatmap/
│  │  │  │  ├─ FileHeatMap.tsx
│  │  │  │  ├─ FolderHeatMap.tsx
│  │  │  │  └─ HeatLegend.tsx
│  │  │  ├─ scanner/
│  │  │  │  └─ ContentScanner.tsx
│  │  │  ├─ ui/               (Radix UI Components)
│  │  │  ├─ upload/
│  │  │  │  └─ UploadZone.tsx
│  │  │  └─ activation/
│  │  │     └─ ActivationModal.tsx
│  │  │
│  │  ├─ pages/               (Route Pages)
│  │  │  ├─ Dashboard.tsx
│  │  │  ├─ LandingPage.tsx
│  │  │  ├─ analysis/
│  │  │  ├─ heatmap/
│  │  │  ├─ scanner/
│  │  │  └─ reports/
│  │  │
│  │  ├─ hooks/               (Custom React Hooks)
│  │  │  ├─ use-mobile.ts
│  │  │  └─ use-project.ts
│  │  │
│  │  ├─ store/               (Zustand State)
│  │  │  ├─ useLicenseStore.ts
│  │  │  ├─ useProjectStore.ts
│  │  │  └─ useAnalysisStore.ts
│  │  │
│  │  ├─ services/            (API Services)
│  │  │  ├─ whatsappService.ts
│  │  │  ├─ projectService.ts
│  │  │  ├─ analysisService.ts
│  │  │  └─ sonnarService.ts
│  │  │
│  │  ├─ types/               (TypeScript Types)
│  │  │  └─ index.ts
│  │  │
│  │  ├─ lib/                 (Utilities)
│  │  │  └─ utils.ts
│  │  │
│  │  ├─ App.tsx
│  │  ├─ main.tsx
│  │  ├─ App.css
│  │  └─ index.css
│  │
│  ├─ public/                 (Static Assets)
│  ├─ vite.config.ts
│  ├─ tailwind.config.js
│  ├─ tsconfig.json
│  └─ package.json
│
├─ 🔧 Backend (NestJS + Express)
│  ├─ src/
│  │  ├─ modules/            (Feature Modules)
│  │  │  ├─ auth/
│  │  │  │  ├─ auth.controller.ts
│  │  │  │  ├─ auth.service.ts
│  │  │  │  ├─ jwt.strategy.ts
│  │  │  │  ├─ entities/
│  │  │  │  │  └─ user.entity.ts
│  │  │  │  ├─ dto/
│  │  │  │  │  ├─ login.dto.ts
│  │  │  │  │  └─ register.dto.ts
│  │  │  │  └─ auth.module.ts
│  │  │  │
│  │  │  ├─ projects/
│  │  │  │  ├─ projects.controller.ts
│  │  │  │  ├─ projects.service.ts
│  │  │  │  ├─ entities/
│  │  │  │  │  └─ project.entity.ts
│  │  │  │  ├─ dto/
│  │  │  │  │  └─ create-project.dto.ts
│  │  │  │  └─ projects.module.ts
│  │  │  │
│  │  │  ├─ analysis/
│  │  │  │  ├─ analysis.controller.ts
│  │  │  │  ├─ analysis.service.ts
│  │  │  │  ├─ engines/        (Analysis Engines)
│  │  │  │  │  ├─ code-analyzer.engine.ts
│  │  │  │  │  ├─ file-processor.engine.ts
│  │  │  │  │  ├─ dependency-checker.engine.ts
│  │  │  │  │  └─ security-scanner.engine.ts
│  │  │  │  ├─ dto/
│  │  │  │  │  └─ analysis-result.dto.ts
│  │  │  │  └─ analysis.module.ts
│  │  │  │
│  │  │  ├─ sonnar/
│  │  │  │  ├─ sonnar.controller.ts
│  │  │  │  ├─ sonnar.service.ts
│  │  │  │  ├─ engines/        (AI Engines)
│  │  │  │  │  ├─ error-detector.engine.ts
│  │  │  │  │  ├─ performance-tester.engine.ts
│  │  │  │  │  ├─ ai-predictor.engine.ts
│  │  │  │  │  └─ behavioral-analyzer.engine.ts
│  │  │  │  ├─ dto/
│  │  │  │  │  ├─ error-report.dto.ts
│  │  │  │  │  └─ performance-result.dto.ts
│  │  │  │  └─ sonnar.module.ts
│  │  │  │
│  │  │  ├─ licenses/
│  │  │  │  ├─ licenses.controller.ts
│  │  │  │  ├─ licenses.service.ts
│  │  │  │  ├─ entities/
│  │  │  │  │  └─ license.entity.ts
│  │  │  │  ├─ generators/
│  │  │  │  │  └─ license-generator.ts
│  │  │  │  ├─ dto/
│  │  │  │  │  └─ validate-license.dto.ts
│  │  │  │  └─ licenses.module.ts
│  │  │  │
│  │  │  ├─ integrations/
│  │  │  │  ├─ github/
│  │  │  │  ├─ whatsapp/
│  │  │  │  └─ integrations.module.ts
│  │  │  │
│  │  │  └─ reports/
│  │  │     ├─ reports.controller.ts
│  │  │     ├─ reports.service.ts
│  │  │     ├─ generators/
│  │  │     │  ├─ json-generator.ts
│  │  │     │  ├─ txt-generator.ts
│  │  │     │  └─ pdf-generator.ts
│  │  │     └─ reports.module.ts
│  │  │
│  │  ├─ common/
│  │  │  ├─ guards/
│  │  │  │  ├─ auth.guard.ts
│  │  │  │  └─ license.guard.ts
│  │  │  ├─ interceptors/
│  │  │  │  ├─ logging.interceptor.ts
│  │  │  │  └─ transform.interceptor.ts
│  │  │  ├─ filters/
│  │  │  │  └─ http-exception.filter.ts
│  │  │  └─ decorators/
│  │  │     ├─ current-user.decorator.ts
│  │  │     └─ require-license.decorator.ts
│  │  │
│  │  ├─ config/             (Configuration)
│  │  │  ├─ database.config.ts
│  │  │  ├─ jwt.config.ts
│  │  │  └─ app.config.ts
│  │  │
│  │  ├─ app.module.ts       (Root Module)
│  │  └─ main.ts             (Entry Point)
│  │
│  ├─ migrations/            (Database Migrations)
│  ├─ test/                  (Tests)
│  ├─ Dockerfile
│  ├─ nest-cli.json
│  ├─ tsconfig.json
│  └─ package.json
│
├─ 📚 SONNAR SDK
│  ├─ src/
│  │  ├─ agent.ts            (Error Agent)
│  │  ├─ api.ts              (API Client)
│  │  ├─ index.ts            (Main Export)
│  │  ├─ types.ts            (Type Definitions)
│  │  └─ websocket.ts        (WebSocket Client)
│  │
│  ├─ dist/                  (Compiled)
│  └─ package.json
│
├─ 🐳 Docker
│  ├─ Dockerfile.frontend    (Frontend Image)
│  ├─ Dockerfile             (Backend Image)
│  └─ docker-compose.yml     (Compose Config)
│
├─ 📋 Configuration Files
│  ├─ .env.example
│  ├─ .gitignore
│  ├─ .github/
│  │  └─ workflows/
│  │     └─ ci-cd.yml        (GitHub Actions)
│  ├─ render.yaml            (Render Deploy Config)
│  ├─ nginx.conf             (Nginx Config)
│  ├─ tailwind.config.js
│  ├─ postcss.config.js
│  ├─ eslint.config.js
│  ├─ components.json
│  │
│  ├─ README.md
│  ├─ QUICKSTART.md
│  ├─ DEPLOY.md
│  ├─ RENDER_DEPLOYMENT_GUIDE.md
│  ├─ LOCAL_TESTING.md
│  └─ DEVELOPMENT_ROADMAP.md
│
└─ 📦 Package.json (Root)
```

---

## 🔄 Data Flow Diagram

```
User Action (Upload ZIP)
         ↓
   Frontend Upload Modal
         ↓
POST /api/projects/upload
         ↓
   File Processing Engine
   ├─ Extract ZIP
   ├─ Read File Tree
   ├─ Detect Languages
   └─ Count LOC
         ↓
   Store in PostgreSQL
   Cache in Redis
         ↓
GET /api/analysis/:projectId
         ↓
   Analysis Service
   ├─ Code Analyzer
   ├─ Dependency Checker
   ├─ Security Scanner
   └─ Sonnar AI
         ↓
   Return JSON Results
         ↓
   Frontend Dashboard Rendering
   ├─ ProjectSummary
   ├─ ProjectDNA
   ├─ ProjectScore
   ├─ HeatMap
   └─ Content Scanner
```

---

## 🔐 Authentication Flow

```
Login Form (Frontend)
    ↓
POST /api/auth/login
    ↓
Verify Credentials
    ↓
Generate JWT Token
    ↓
Return {token, refreshToken}
    ↓
Store in localStorage (Frontend)
    ↓
Include in every API request:
Authorization: Bearer {token}
    ↓
Validate Token (Backend Guard)
    ↓
Execute API Handler
```

---

## 📊 Database Schema (PostgreSQL)

```sql
-- Users
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR UNIQUE,
  password_hash VARCHAR,
  role VARCHAR DEFAULT 'user',
  created_at TIMESTAMP
);

-- Projects
CREATE TABLE projects (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users,
  name VARCHAR,
  file_size BIGINT,
  files_count INTEGER,
  lines_count INTEGER,
  main_language VARCHAR,
  analyzed_at TIMESTAMP
);

-- Analysis Results
CREATE TABLE analysis_results (
  id UUID PRIMARY KEY,
  project_id UUID REFERENCES projects,
  score INTEGER,
  dna VARCHAR,
  structure JSONB,
  dependencies JSONB,
  issues JSONB,
  created_at TIMESTAMP
);

-- SONNAR Errors
CREATE TABLE sonnar_errors (
  id UUID PRIMARY KEY,
  project_id UUID REFERENCES projects,
  type VARCHAR,
  severity VARCHAR,
  file_path VARCHAR,
  line_number INTEGER,
  message TEXT,
  created_at TIMESTAMP
);

-- Licenses
CREATE TABLE licenses (
  id UUID PRIMARY KEY,
  feature_code VARCHAR,
  license_key VARCHAR UNIQUE,
  user_id UUID REFERENCES users,
  status VARCHAR,
  expires_at TIMESTAMP
);
```

---

## 🚀 Deployment Architecture

```
GitHub Repository
    ↓
GitHub Actions (CI/CD)
├─ Build & Test
├─ Lint & Format
└─ Push to Docker Registry
    ↓
Render.com
├─ Frontend (Static Site)
├─ Backend (Web Service)
├─ PostgreSQL Database
└─ Redis Cache
    ↓
HTTPS Endpoints
├─ https://knoux-frontend.onrender.com
└─ https://knoux-backend.onrender.com
```

---

## 📖 How to Read This Code

### For Frontend Developers:
1. Start in `src/App.tsx` → see routing structure
2. Explore `src/pages/` → understand page components
3. Check `src/components/` → reusable components
4. Review `src/store/` → state management

### For Backend Developers:
1. Start in `backend/src/app.module.ts` → see module imports
2. Explore `backend/src/modules/` → feature modules
3. Check `backend/src/common/` → shared utilities
4. Review `backend/src/config/` → configuration

### For AI/ML Engineers:
1. Check `backend/src/modules/sonnar/` → AI engines
2. Review `sonnar-sdk/` → SDK implementation
3. Explore ML models → prediction logic

---

## 🧪 Testing Strategy

```
Unit Tests
├─ Components (Jest + React Testing Library)
├─ Services (Jest + Mock)
└─ Utilities (Jest)

Integration Tests
├─ API Endpoints (Supertest)
├─ Database (Jest + PostgreSQL)
└─ External Integrations (Mock)

E2E Tests
├─ User Workflows (Playwright)
├─ Critical Paths (Cypress)
└─ Performance (Lighthouse CI)
```

---

## 📈 Performance Targets

| Metric | Target | Current |
|--------|--------|---------|
| First Contentful Paint (FCP) | < 1.5s | - |
| Largest Contentful Paint (LCP) | < 2.5s | - |
| Cumulative Layout Shift (CLS) | < 0.1 | - |
| API Response Time | < 500ms | - |
| Database Query | < 200ms | - |
| Bundle Size | < 200KB | - |

---

**Document Version**: 1.0  
**Last Updated**: 11 Feb 2026  
**Maintained By**: KNOUX Team
