import { useState } from "react";
import { Heart, MapPin, Copy, Check, MessageCircle, Users, TrendingUp, DollarSign } from "lucide-react";
import campaignHero from "@/assets/campaign-hero.jpg";
import { toast } from "sonner";

const tabs = [
  { id: "Sobre", label: "Sobre" },
  { id: "Atualizações", label: "Atualizações" },
  { id: "Quem ajudou", label: "Quem ajudou" },
  { id: "Comentários", label: "Comentários" },
  { id: "Doações", label: "Doações" },
] as const;

const PIX_KEY = "tratamento.nalinha@vakinha.com.br";

const updates = [
  {
    date: "18 de abril de 2026",
    title: "Nalinha começou a fisioterapia! 🐾",
    content:
      "Boas notícias! Após a primeira consulta especializada, iniciamos as sessões de fisioterapia. Ela está respondendo muito bem ao tratamento inicial e já consegue apoiar a patinha por mais tempo.",
  },
  {
    date: "02 de abril de 2026",
    title: "Cirurgia agendada para o dia 25",
    content:
      "Conseguimos agendar a cirurgia ortopédica! Graças a cada doação, fechamos o pacote com a clínica. Continuem nos ajudando a alcançar a meta para cobrir o pós-operatório.",
  },
];

// Lista de doadores que totaliza exatamente R$ 6.853,00
const supporters = [
  { name: "Ana Paula S.", amount: 200, time: "há 2 horas" },
  { name: "Carlos M.", amount: 50, time: "há 5 horas" },
  { name: "Doador anônimo", amount: 100, time: "há 8 horas" },
  { name: "Juliana R.", amount: 30, time: "há 1 dia" },
  { name: "Pedro Henrique", amount: 500, time: "há 1 dia" },
  { name: "Maria Clara", amount: 25, time: "há 2 dias" },
  { name: "Roberto F.", amount: 150, time: "há 2 dias" },
  { name: "Fernanda L.", amount: 75, time: "há 3 dias" },
  { name: "Doador anônimo", amount: 300, time: "há 3 dias" },
  { name: "Lucas Andrade", amount: 50, time: "há 4 dias" },
  { name: "Patrícia G.", amount: 200, time: "há 4 dias" },
  { name: "Marcos V.", amount: 1000, time: "há 5 dias" },
  { name: "Camila T.", amount: 40, time: "há 5 dias" },
  { name: "Doador anônimo", amount: 60, time: "há 6 dias" },
  { name: "Renato O.", amount: 250, time: "há 6 dias" },
  { name: "Bianca M.", amount: 35, time: "há 1 semana" },
  { name: "Eduardo S.", amount: 500, time: "há 1 semana" },
  { name: "Tatiana R.", amount: 80, time: "há 1 semana" },
  { name: "Gabriel P.", amount: 120, time: "há 1 semana" },
  { name: "Doador anônimo", amount: 45, time: "há 8 dias" },
  { name: "Larissa C.", amount: 200, time: "há 8 dias" },
  { name: "Vinícius A.", amount: 90, time: "há 9 dias" },
  { name: "Sofia B.", amount: 150, time: "há 9 dias" },
  { name: "Doador anônimo", amount: 25, time: "há 10 dias" },
  { name: "Henrique D.", amount: 300, time: "há 10 dias" },
  { name: "Mariana E.", amount: 70, time: "há 11 dias" },
  { name: "Felipe N.", amount: 178, time: "há 12 dias" },
  { name: "Aline V.", amount: 500, time: "há 12 dias" },
  { name: "Doador anônimo", amount: 530, time: "há 2 semanas" },
];

const comments = [
  { name: "Beatriz L.", time: "há 3 horas", content: "Que linda a Nalinha! Estou torcendo muito pela recuperação dela. 💚" },
  { name: "Rafael T.", time: "há 1 dia", content: "Compartilhei com toda família. Vamos chegar na meta!" },
  { name: "Doador anônimo", time: "há 2 dias", content: "Que Deus abençoe a Nalinha e toda sua família. Força!" },
  { name: "Luana M.", time: "há 3 dias", content: "Pequena contribuição com muito amor. Melhoras, peludinha!" },
  { name: "Thiago R.", time: "há 4 dias", content: "Minha cachorrinha passou por algo parecido. Vai dar tudo certo!" },
  { name: "Camila P.", time: "há 5 dias", content: "Toda doação é uma demonstração de amor. Conta comigo!" },
  { name: "Doador anônimo", time: "há 6 dias", content: "Animais merecem todo nosso carinho. Boa recuperação!" },
  { name: "André S.", time: "há 1 semana", content: "Compartilhando nas minhas redes. Vamos juntos!" },
  { name: "Vanessa K.", time: "há 1 semana", content: "Que linda iniciativa! Torcendo muito aqui." },
  { name: "Bruno C.", time: "há 9 dias", content: "Força família! A Nalinha vai sair dessa." },
  { name: "Patrícia O.", time: "há 11 dias", content: "Doei e compartilhei. Sucesso na recuperação!" },
  { name: "Doador anônimo", time: "há 2 semanas", content: "Cada vida importa. Que ela se recupere logo!" },
];

const formatBRL = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const CampaignContent = () => {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]["id"]>("Sobre");
  const [copied, setCopied] = useState(false);
  const [favorited, setFavorited] = useState(false);
  const INITIAL_VISIBLE = 4;
  const STEP = 4;
  const [visibleSupporters, setVisibleSupporters] = useState(INITIAL_VISIBLE);
  const [visibleDonations, setVisibleDonations] = useState(INITIAL_VISIBLE);
  const [visibleComments, setVisibleComments] = useState(3);

  const copyPix = async () => {
    try {
      await navigator.clipboard.writeText(PIX_KEY);
      setCopied(true);
      toast.success("Chave Pix copiada!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Não foi possível copiar");
    }
  };

  return (
    <article className="space-y-6 animate-fade-in">
      <div className="relative overflow-hidden rounded-xl bg-muted shadow-card">
        <img
          src={campaignHero}
          alt="Nalinha, cachorrinha caramelo precisando de tratamento"
          className="h-[280px] w-full object-cover sm:h-[380px] md:h-[460px]"
          width={1280}
          height={768}
        />
        <button
          onClick={() => setFavorited(!favorited)}
          aria-label="Favoritar campanha"
          className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-card shadow-elevated transition-transform hover:scale-110"
        >
          <Heart
            className={`h-5 w-5 transition-colors ${
              favorited ? "fill-destructive text-destructive" : "text-foreground/70"
            }`}
          />
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        <span>Animais / Pets</span>
        <span className="text-primary">•</span>
        <MapPin className="h-3.5 w-3.5" />
        <span>Santos / SP</span>
      </div>

      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold leading-tight text-foreground sm:text-4xl md:text-[2.5rem]">
          Tratamento Nalinha
        </h1>
        <p className="text-sm text-muted-foreground">
          Vaquinha #4827193 · Criada em 12 de março de 2026
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-border overflow-x-auto">
        <div className="flex gap-1 min-w-max">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-4 py-3 text-sm font-semibold transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-primary" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Pix */}
      <div className="rounded-xl border border-border bg-muted/60 p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">
              Doe direto pelo Pix
            </p>
            <p className="font-mono text-sm font-medium text-foreground break-all">
              {PIX_KEY}
            </p>
          </div>
          <button
            onClick={copyPix}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-card border border-border px-4 py-2.5 text-sm font-semibold text-foreground hover:border-primary hover:text-primary transition-colors shrink-0"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copiado!" : "Copiar"}
          </button>
        </div>
      </div>

      {/* Tab content */}
      <div className="animate-fade-in" key={activeTab}>
        {activeTab === "Sobre" && (
          <div className="space-y-4 text-foreground/90 leading-relaxed">
            <h2 className="text-xl font-bold text-foreground">A história da Nalinha</h2>
            <p>
              A Nalinha é uma cachorrinha caramelo de apenas dois anos que chegou em
              nossa casa após ser resgatada das ruas de Santos. Desde o primeiro dia,
              ela conquistou todos com seu jeito doce e olhar carinhoso. Infelizmente,
              recebemos um diagnóstico que mudou tudo: ela precisa de uma cirurgia urgente
              para tratar uma displasia coxofemoral severa.
            </p>
            <p>
              O tratamento envolve cirurgia ortopédica especializada, sessões de
              fisioterapia, medicamentos contínuos e acompanhamento veterinário por
              pelo menos seis meses. O orçamento total chega a R$ 15.000,00.
            </p>
            <p>
              Cada doação, por menor que seja, faz uma diferença enorme. Compartilhar
              também ajuda muito! Toda contribuição se transforma em mais um passo na
              recuperação dela. 💚
            </p>
          </div>
        )}

        {activeTab === "Atualizações" && (
          <div className="space-y-5">
            <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Atualizações da campanha
            </h2>
            {updates.map((u, i) => (
              <div
                key={i}
                className="rounded-xl border border-border bg-card p-5 shadow-card"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {u.date}
                </p>
                <h3 className="mt-1 text-base font-bold text-foreground">{u.title}</h3>
                <p className="mt-2 text-sm text-foreground/80 leading-relaxed">
                  {u.content}
                </p>
              </div>
            ))}
          </div>
        )}

        {activeTab === "Quem ajudou" && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              Apoiadores recentes
            </h2>
            <div className="rounded-xl border border-border bg-card divide-y divide-border overflow-hidden">
              {supporters.slice(0, visibleSupporters).map((s, i) => (
                <div key={i} className="flex items-center justify-between p-4 animate-fade-in">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-soft text-primary font-bold text-sm shrink-0">
                      {s.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-foreground text-sm truncate">
                        {s.name}
                      </p>
                      <p className="text-xs text-muted-foreground">{s.time}</p>
                    </div>
                  </div>
                  <p className="font-bold text-primary text-sm shrink-0">
                    {formatBRL(s.amount)}
                  </p>
                </div>
              ))}
            </div>
            {visibleSupporters < supporters.length && (
              <div className="flex justify-center pt-2">
                <button
                  onClick={() =>
                    setVisibleSupporters((v) => Math.min(v + STEP, supporters.length))
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary-soft px-5 py-2.5 text-sm font-bold text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  Ver mais apoiadores
                  <span className="text-xs font-semibold opacity-80">
                    ({supporters.length - visibleSupporters} restantes)
                  </span>
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === "Comentários" && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-primary" />
              Mensagens de apoio
            </h2>
            <div className="space-y-3">
              {comments.slice(0, visibleComments).map((c, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-border bg-card p-4 shadow-card animate-fade-in"
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-semibold text-foreground text-sm">{c.name}</p>
                    <p className="text-xs text-muted-foreground">{c.time}</p>
                  </div>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    {c.content}
                  </p>
                </div>
              ))}
            </div>
            {visibleComments < comments.length && (
              <div className="flex justify-center pt-2">
                <button
                  onClick={() =>
                    setVisibleComments((v) => Math.min(v + 3, comments.length))
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary-soft px-5 py-2.5 text-sm font-bold text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  Ver mais comentários
                  <span className="text-xs font-semibold opacity-80">
                    ({comments.length - visibleComments} restantes)
                  </span>
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === "Doações" && (() => {
          const visibleList = supporters.slice(0, visibleDonations);
          const partial = visibleList.reduce((s, x) => s + x.amount, 0);
          const total = supporters.reduce((s, x) => s + x.amount, 0);
          const pct = Math.min(100, (partial / total) * 100);
          return (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-primary" />
                Histórico de doações
              </h2>

              <div className="rounded-xl border border-border bg-card p-4 space-y-2">
                <div className="flex items-baseline justify-between flex-wrap gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Total exibido
                  </span>
                  <span className="text-sm font-bold text-foreground">
                    <span className="text-primary text-lg">{formatBRL(partial)}</span>
                    <span className="text-muted-foreground font-medium"> de {formatBRL(total)}</span>
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-muted/60">
                    <tr>
                      <th className="text-left p-3 font-semibold text-foreground">Apoiador</th>
                      <th className="text-left p-3 font-semibold text-foreground hidden sm:table-cell">Quando</th>
                      <th className="text-right p-3 font-semibold text-foreground">Valor</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {visibleList.map((s, i) => (
                      <tr key={i} className="animate-fade-in">
                        <td className="p-3 text-foreground">{s.name}</td>
                        <td className="p-3 text-muted-foreground hidden sm:table-cell">{s.time}</td>
                        <td className="p-3 text-right font-bold text-primary">
                          {formatBRL(s.amount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {visibleDonations < supporters.length ? (
                <div className="flex justify-center pt-2">
                  <button
                    onClick={() =>
                      setVisibleDonations((v) => Math.min(v + STEP, supporters.length))
                    }
                    className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary-soft px-5 py-2.5 text-sm font-bold text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    Ver mais doações
                    <span className="text-xs font-semibold opacity-80">
                      ({supporters.length - visibleDonations} restantes)
                    </span>
                  </button>
                </div>
              ) : (
                <p className="text-center text-sm font-semibold text-primary pt-2">
                  ✅ Você visualizou todas as {supporters.length} doações — total {formatBRL(total)}
                </p>
              )}
            </div>
          );
        })()}
      </div>
    </article>
  );
};
