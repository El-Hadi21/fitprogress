import { useQuery } from '@tanstack/react-query'
import { Activity, CheckCircle2, RefreshCw, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { fetchHealth } from '@/services/health'

export function DashboardPage() {
  const { data, isLoading, isError, error, refetch, isFetching } = useQuery({
    queryKey: ['health'],
    queryFn: fetchHealth,
  })

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-border bg-card p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-primary">
          Suivi d&apos;entraînement
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight">Bienvenue sur FitProgress</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Enregistrez vos séances de musculation, suivez vos charges et visualisez votre progression
          semaine après semaine.
        </p>
      </section>

      <section
        aria-label="État de connexion API"
        className="rounded-2xl border border-border bg-card p-5"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Activity className="size-4 text-primary" />
            <h2 className="text-sm font-semibold">Connexion Backend</h2>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              void refetch()
            }}
            disabled={isFetching}
          >
            <RefreshCw className={isFetching ? 'size-3.5 animate-spin' : 'size-3.5'} />
            Actualiser
          </Button>
        </div>

        <div className="mt-4">
          {isLoading ? (
            <p className="text-sm text-muted-foreground">Vérification de l&apos;API en cours...</p>
          ) : isError ? (
            <div className="flex items-start gap-2.5 rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
              <XCircle className="mt-0.5 size-4 shrink-0" />
              <div>
                <p className="font-medium">API indisponible</p>
                <p className="mt-0.5 text-xs opacity-90">
                  {error instanceof Error
                    ? error.message
                    : 'Impossible de joindre GET /api/v1/health'}
                </p>
              </div>
            </div>
          ) : data ? (
            <div className="flex items-start gap-2.5 rounded-xl border border-primary/30 bg-primary/10 p-3 text-sm">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
              <div className="space-y-1">
                <p className="font-medium text-foreground">
                  API opérationnelle ({data.status})
                </p>
                <p className="text-xs text-muted-foreground">
                  Service : <span className="font-mono text-foreground">{data.service}</span>
                </p>
                <p className="text-xs text-muted-foreground">
                  Horodatage : <span className="font-mono">{data.timestamp}</span>
                </p>
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </div>
  )
}
