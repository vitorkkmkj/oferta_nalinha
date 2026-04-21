import { Heart, Users, Shield, Share2, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const RAISED = 6853;
const GOAL = 15000;

const formatBRL = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const DonationCard = () => {
  const progress = Math.min((RAISED / GOAL) * 100, 100);

  return (
    <aside className="lg:sticky lg:top-24 space-y-4 animate-fade-in">
      <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-elevated space-y-5">
        {/* Amount */}
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Arrecadado
          </p>
          <p className="text-3xl sm:text-4xl font-extrabold text-primary">
            {formatBRL(RAISED)}
          </p>
          <p className="text-sm text-muted-foreground">
            de <span className="font-semibold">{formatBRL(GOAL)}</span>
          </p>
        </div>

        {/* Progress */}
        <div className="space-y-2">
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-all duration-700 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-xs font-medium text-muted-foreground">
            <span className="text-primary font-bold">{progress.toFixed(0)}%</span> da meta atingida
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 py-2 border-y border-border">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-soft">
              <Heart className="h-4 w-4 text-primary fill-primary" />
            </div>
            <div>
              <p className="text-base font-bold text-foreground leading-tight">347</p>
              <p className="text-[11px] text-muted-foreground leading-tight">Corações</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-soft">
              <Users className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-base font-bold text-foreground leading-tight">182</p>
              <p className="text-[11px] text-muted-foreground leading-tight">Apoiadores</p>
            </div>
          </div>
        </div>

        {/* CTAs */}
        <div className="space-y-2.5">
          <Button asChild variant="vakinha" size="vakinhaLg" className="w-full">
            <Link to="/vaquinha/tratamento-nalinha/contribua">Quero Ajudar</Link>
          </Button>
          <Button variant="vakinhaOutline" size="vakinhaLg" className="w-full">
            <Share2 className="h-4 w-4" />
            Compartilhar
          </Button>
        </div>

        {/* Protected */}
        <div className="flex items-center gap-2.5 rounded-lg bg-primary-soft px-3 py-2.5">
          <Shield className="h-5 w-5 text-primary fill-primary/20" />
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-primary">
              Doação Protegida
            </p>
            <p className="text-[11px] text-foreground/70 leading-tight">
              Pagamento 100% seguro pela Vakinha
            </p>
          </div>
        </div>

        {/* Creator */}
        <div className="flex items-center gap-3 pt-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-hover text-primary-foreground font-bold">
            MC
          </div>
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">Criada por</p>
            <p className="text-sm font-semibold text-foreground truncate">Mariana Costa</p>
          </div>
          <div className="ml-auto flex items-center gap-1 text-xs text-muted-foreground">
            <Calendar className="h-3.5 w-3.5" />
            12/03
          </div>
        </div>
      </div>
    </aside>
  );
};
