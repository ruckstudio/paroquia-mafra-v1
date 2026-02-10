import { useState } from "react";
import { Music, BookOpen, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import SimplePageHero from "@/components/SimplePageHero";
import { AudioPlayer } from "@/components/audio/AudioPlayer";
import {
  useLatestHomilia,
  usePublicHomilias,
  formatDatePt,
  formatDuration,
} from "@/hooks/usePublicData";

const PAGE_SIZE = 8;

const TEMPOS_LABELS: Record<string, string> = {
  advento: "Advento",
  natal: "Natal",
  quaresma: "Quaresma",
  pascoa: "Páscoa",
  tempo_comum: "Tempo Comum",
};

function HomiliasSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <Card key={i}>
          <CardContent className="p-5 space-y-3">
            <Skeleton className="h-5 w-2/3" />
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-10 w-full" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default function Homilias() {
  const [page, setPage] = useState(0);
  const { data: latest, isLoading: loadingLatest } = useLatestHomilia();
  const { data: homiliasData, isLoading: loadingList } = usePublicHomilias(
    PAGE_SIZE,
    page * PAGE_SIZE
  );

  const homilias = homiliasData?.data ?? [];
  const total = homiliasData?.count ?? 0;
  const totalPages = Math.ceil(total / PAGE_SIZE);

  // Exclude latest from the list to avoid duplication
  const listHomilias = latest
    ? homilias.filter((h) => h.id !== latest.id)
    : homilias;

  return (
    <>
      <SimplePageHero
        title="Homilias"
        subtitle="Ouça as homilias do nosso pároco."
        breadcrumbs={[
          { label: "Liturgia", href: "/liturgia/horarios" },
          { label: "Homilias" },
        ]}
      />

      <section className="heritage-section">
        <div className="heritage-container space-y-8">
          {/* Featured / Latest */}
          {loadingLatest ? (
            <Card>
              <CardContent className="p-6 space-y-4">
                <Skeleton className="h-6 w-1/2" />
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-20 w-full" />
              </CardContent>
            </Card>
          ) : latest ? (
            <Card className="border-accent/30 shadow-heritage">
              <CardHeader className="pb-3">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  {latest.tempo_liturgico && (
                    <Badge variant="secondary">
                      {TEMPOS_LABELS[latest.tempo_liturgico] ?? latest.tempo_liturgico}
                    </Badge>
                  )}
                  <span className="text-sm text-muted-foreground">
                    {formatDatePt(latest.data)}
                  </span>
                </div>
                <CardTitle className="font-serif text-xl md:text-2xl">{latest.titulo}</CardTitle>
                {latest.evangelho_referencia && (
                  <p className="flex items-center gap-1.5 text-sm text-muted-foreground mt-1">
                    <BookOpen className="h-4 w-4" />
                    {latest.evangelho_referencia}
                  </p>
                )}
              </CardHeader>
              <CardContent className="pt-0">
                <AudioPlayer src={latest.audio_url} title={latest.titulo} />
                {latest.tags && latest.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {latest.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            <div className="flex flex-col items-center py-16 text-center">
              <Music className="h-12 w-12 text-muted-foreground/40 mb-4" />
              <h3 className="font-serif text-lg font-medium mb-1">Sem homilias publicadas</h3>
              <p className="text-sm text-muted-foreground">
                Volte mais tarde para ouvir as homilias do nosso pároco.
              </p>
            </div>
          )}

          {/* Homilias List */}
          {(loadingList && page === 0) ? (
            <HomiliasSkeleton />
          ) : listHomilias.length > 0 && (
            <>
              <h2 className="font-serif text-lg sm:text-xl font-semibold text-foreground">
                Homilias anteriores
              </h2>
              <div className="space-y-3 sm:space-y-4">
                {listHomilias.map((homilia) => (
                  <Card key={homilia.id} className="border-accent/10 hover:border-accent/25 transition-colors">
                    <CardContent className="p-4 sm:p-5">
                      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                        <div className="flex-1 min-w-0 space-y-1">
                          <h3 className="font-serif font-semibold text-foreground line-clamp-1">
                            {homilia.titulo}
                          </h3>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                            <span>{formatDatePt(homilia.data)}</span>
                            {homilia.duracao && (
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {formatDuration(homilia.duracao)}
                              </span>
                            )}
                            {homilia.tempo_liturgico && (
                              <Badge variant="outline" className="text-xs">
                                {TEMPOS_LABELS[homilia.tempo_liturgico] ?? homilia.tempo_liturgico}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="mt-3">
                        <AudioPlayer src={homilia.audio_url} compact />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-3 pt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={page === 0}
                    onClick={() => setPage((p) => p - 1)}
                  >
                    Anterior
                  </Button>
                  <span className="text-sm text-muted-foreground">
                    {page + 1} / {totalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={page >= totalPages - 1}
                    onClick={() => setPage((p) => p + 1)}
                  >
                    Seguinte
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
