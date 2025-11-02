# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

Saasfly 是一个企业级的 Next.js SaaS 应用程序样板，使用 Monorepo 架构构建。项目基于 Turbo 管理，提供完整的用户认证、支付处理、国际化等功能。

## 常用开发命令

### 基础命令
- `bun install` - 安装所有依赖
- `bun run dev` - 并行启动所有开发服务
- `bun run dev:web` - 启动 Web 应用（不包含 Stripe 服务）
- `bun run build` - 构建所有包
- `bun run lint` - 代码检查
- `bun run lint:fix` - 自动修复代码格式问题
- `bun run typecheck` - TypeScript 类型检查
- `bun run format` - 代码格式化
- `bun run format:fix` - 自动修复格式问题

### 数据库命令
- `bun run db:push` - 推送数据库 schema 变更
- `cd ./packages/db/ && bun db:push` - 在数据库包目录中推送变更

### 清理命令
- `bun run clean` - 清理 node_modules
- `bun run clean:workspaces` - 清理所有工作空间的构建文件

## 项目架构

### Monorepo 结构
- **apps/**: 应用程序
  - `nextjs/`: 主要的 Next.js Web 应用
  - `auth-proxy/`: 认证代理服务
- **packages/**: 共享包
  - `api/`: API 相关工具和类型
  - `auth/`: 认证相关功能（目前使用 Clerk）
  - `common/`: 通用工具和常量
  - `db/`: 数据库 schema 和连接（使用 Prisma + Kysely）
  - `stripe/`: Stripe 支付集成
  - `ui/`: 共享 UI 组件
- **tooling/**: 开发工具配置
  - `eslint-config/`: ESLint 配置
  - `prettier-config/`: Prettier 配置
  - `tailwind-config/`: Tailwind CSS 配置
  - `typescript-config/`: TypeScript 配置

### 技术栈
- **框架**: Next.js 14 (App Router)
- **认证**: Clerk（2025年6月后默认使用，NextAuth 实现可在 feature-nextauth 分支找到）
- **数据库**: PostgreSQL + Prisma + Kysely
- **状态管理**: Zustand
- **API**: tRPC + React Query
- **UI**: Tailwind CSS + Shadcn/ui + Framer Motion + Lucide Icons
- **支付**: Stripe
- **邮件**: Resend + React-email
- **国际化**: next-intl
- **包管理**: Bun + Turbo

### 开发工作流
1. 使用 `bun run dev:web` 启动开发服务器，始终在端口号3000启动
2. 数据库变更先修改 `packages/db/` 中的 schema
3. 使用 `bun run db:push` 应用数据库变更
4. 提交前运行 `bun run lint` 和 `bun run typecheck`
5. 使用 `bun run build` 测试生产构建

### 环境配置
- 复制 `.env.example` 到 `.env.local`
- 必须先配置数据库 POSTGRES_URL
- 主要环境变量：NEXT_PUBLIC_APP_URL、数据库连接、Clerk 配置、Stripe 配置等

### 管理后台
- 设置 `ADMIN_EMAIL` 环境变量（如：`ADMIN_EMAIL="admin@saasfly.io,root@saasfly.io"`）
- 访问 `/admin/dashboard` 进入管理界面

## 重要注意事项

- 项目使用 Bun 作为包管理器（版本 v1.1.10）
- Node.js 版本要求 >= 18
- 认证系统在 2025年6月后切换为 Clerk
- 使用 Turbo 管理 Monorepo，依赖关系通过 pipeline 定义
- 代码质量工具：ESLint、Prettier、TypeScript
- 生产部署推荐使用 Vercel

## 文档规范

- **CLAUDE.md 文件应保留在项目根目录**（Claude Code 专用配置文件）
- 其他所有 Markdown 文档文件都应放在 `docs/` 文件夹下
- 包括 README、技术文档、API 文档等所有 .md 文件（CLAUDE.md 除外）
- 保持项目根目录整洁，仅保留必要的配置文件