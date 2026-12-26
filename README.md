# 短视频多智能体创作台 (ShortVideo Agent Studio)

基于多智能体协作的竖屏短视频前期内容生成系统：选题策划 → 脚本创作 → 分镜规划 → 素材匹配 → 内容校验，输出可直接用于剪辑的结构化生产方案。

## 技术栈

| 层 | 选型 |
|---|---|
| 前端 | React 19 · TypeScript · Vite · Tailwind CSS v4 · shadcn/ui · TanStack Query · React Hook Form + Zod |
| 后端 | Python 3.11+ · FastAPI · Pydantic v2 · SQLAlchemy 2 (async) · Alembic |
| 数据/中间件 | PostgreSQL 16（Docker） · Redis 7（Docker） |
| 部署 | Docker Compose（Nginx + api + postgres + redis） · Cloudflare · GitHub Actions |

## 目录结构

```
shortvideo-agent-studio/
├─ backend/                 # FastAPI 后端
│  ├─ app/
│  │  ├─ api/               # 路由
│  │  ├─ core/              # 配置、Redis 等基础设施
│  │  ├─ db/                # SQLAlchemy 引擎与会话
│  │  ├─ models/            # ORM 模型
│  │  ├─ schemas/           # Pydantic 数据契约
│  │  └─ services/          # 业务服务（后续：调度、LLM 封装、校验等）
│  ├─ alembic/              # 数据库迁移
│  ├─ tests/
│  ├─ Dockerfile
│  ├─ requirements.txt
│  └─ pyproject.toml
├─ frontend/                # React 前端
│  ├─ src/components/ui/    # shadcn/ui 组件
│  └─ Dockerfile + nginx.conf
├─ .github/workflows/ci.yml # GitHub Actions CI
├─ docker-compose.yml
├─ .env.example
└─ README.md
```

## 快速开始

### 1. 环境变量

```bash
cp .env.example .env
# 编辑 .env：修改 POSTGRES_PASSWORD，填入 LLM_API_KEY 等
```

### 2. 一键启动全部服务（推荐）

```bash
docker compose up -d --build
```

- 前端页面：http://localhost
- 后端文档：http://localhost:8000/docs
- 健康检查：http://localhost:8000/api/health （同时检查 PostgreSQL 与 Redis）

### 3. 本地开发

后端：

```bash
cd backend
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
pip install pytest ruff
# 仅启动 Postgres + Redis 容器：
docker compose up -d postgres redis
alembic upgrade head
uvicorn app.main:app --reload --port 8000
```

前端：

```bash
cd frontend
npm install
npm run dev   # http://localhost:5173，/api 代理到 http://localhost:8000
```

## 测试与检查

```bash
# backend
cd backend && ruff check app && pytest
# frontend
cd frontend && npm run lint && npm run build
```

## 数据库迁移

```bash
cd backend
alembic revision --autogenerate -m "describe change"
alembic upgrade head
```
