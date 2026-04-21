import { Heart } from "lucide-react";
import related1 from "@/assets/related-1.jpg";
import related2 from "@/assets/related-2.jpg";
import related3 from "@/assets/related-3.jpg";
import related4 from "@/assets/related-4.jpg";

const formatBRL = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const campaigns = [
  {
    img: related1,
    title: "Ajude o seu Antônio a recuperar a casa",
    raised: 12450,
    goal: 25000,
    hearts: 234,
  },
  {
    img: related2,
    title: "Cirurgia urgente para o pequeno Gabriel",
    raised: 38900,
    goal: 50000,
    hearts: 1287,
  },
  {
    img: related3,
    title: "Lar temporário para gatinhos resgatados",
    raised: 4200,
    goal: 8000,
    hearts: 156,
  },
  {
    img: related4,
    title: "Reconstrução da casa da família Souza",
    raised: 18750,
    goal: 30000,
    hearts: 542,
  },
];

export const RelatedCampaigns = () => {
  return (
    <section className="py-12 sm:py-16 border-t border-border">
      <div className="container">
        <div className="text-center space-y-2 mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
            Outras histórias também precisam de você!
          </h2>
          <p className="text-muted-foreground">
            Descubra outras vaquinhas e faça a diferença na vida de mais pessoas
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {campaigns.map((c, i) => {
            const progress = Math.min((c.raised / c.goal) * 100, 100);
            return (
              <a
                key={i}
                href="#"
                className="group flex flex-col overflow-hidden rounded-xl bg-card border border-border shadow-card hover:shadow-hover hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative h-44 overflow-hidden bg-muted">
                  <img
                    src={c.img}
                    alt={c.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4 space-y-3">
                  <h3 className="text-sm font-bold text-foreground line-clamp-2 min-h-[2.5rem] group-hover:text-primary transition-colors">
                    {c.title}
                  </h3>
                  <div className="space-y-1">
                    <p className="text-lg font-extrabold text-primary leading-none">
                      {formatBRL(c.raised)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      de {formatBRL(c.goal)}
                    </p>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between pt-1 mt-auto border-t border-border">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Heart className="h-3.5 w-3.5 fill-destructive text-destructive" />
                      <span className="font-semibold text-foreground">{c.hearts}</span>
                      corações
                    </div>
                    <span className="text-xs font-semibold text-primary">
                      {progress.toFixed(0)}%
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
