import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

type Health = {
  status: string
  services: {
    database: string
    redis: string
  }
}

async function fetchHealth(): Promise<Health> {
  const res = await fetch('/api/health')
  if (!res.ok) throw new Error('health check failed')
  return res.json()
}

function App() {
  const [showStack, setShowStack] = useState(true)
  const health = useQuery({ queryKey: ['health'], queryFn: fetchHealth })

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-primary-foreground">
              视
            </div>
            <div>
              <div className="text-sm font-semibold">短视频多智能体创作台</div>
              <div className="text-xs text-muted-foreground">
                ShortVideo Agent Studio
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {health.isSuccess ? (
              <Badge variant="default">
                API 正常
              </Badge>
            ) : health.isError ? (
              <Badge variant="destructive">API 未连接</Badge>
            ) : (
              <Badge variant="secondary">检测中…</Badge>
            )}
            <Button size="sm" onClick={() => setShowStack((v) => !v)}>
              {showStack ? '隐藏技术栈' : '查看技术栈'}
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <Card>
          <CardHeader>
            <CardTitle>项目脚手架已就绪</CardTitle>
            <CardDescription>
              多智能体短视频前期内容生产系统 · 单仓库（frontend + backend）
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3 text-sm sm:grid-cols-2">
              <div className="rounded-lg border p-3">
                <div className="font-medium">前端</div>
                <div className="text-muted-foreground">
                  React 19 · TypeScript · Vite · Tailwind v4 · shadcn/ui · TanStack Query
                </div>
              </div>
              <div className="rounded-lg border p-3">
                <div className="font-medium">后端</div>
                <div className="text-muted-foreground">
                  Python · FastAPI · Pydantic v2 · SQLAlchemy · Alembic
                </div>
              </div>
              <div className="rounded-lg border p-3">
                <div className="font-medium">数据与中间件</div>
                <div className="text-muted-foreground">
                  PostgreSQL 16 · Redis 7 · Alembic 迁移
                </div>
              </div>
              <div className="rounded-lg border p-3">
                <div className="font-medium">部署</div>
                <div className="text-muted-foreground">
                  Docker Compose · Nginx · Cloudflare · GitHub Actions
                </div>
              </div>
            </div>

            {showStack && (
              <>
                <Separator />
                <div className="text-sm">
                  <div className="font-medium">服务连通性</div>
                  <div className="mt-1 text-muted-foreground">
                    {health.isPending && '正在检查后端 /api/health …'}
                    {health.isError &&
                      '后端尚未启动（本地运行 docker compose up 后自动恢复）'}
                    {health.isSuccess &&
                      `database: ${health.data.services.database} · redis: ${health.data.services.redis}`}
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

export default App
