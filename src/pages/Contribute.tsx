import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Copy, Check, Shield, Sparkles, Heart } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/vakinha/Header";

const PIX_QR_PAYLOAD =
  "00020126360014BR.GOV.BCB.PIX0114tratamento.nalinha5204000053039865802BR5919Vakinha Nalinha6009SAO PAULO62070503***6304ABCD";

const presetAmounts = [25, 50, 100, 200];

const onlyDigits = (v: string) => v.replace(/\D/g, "");

const formatPhone = (v: string) => {
  const d = onlyDigits(v).slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)} ${d.slice(7)}`;
};

const formatCPF = (v: string) => {
  const d = onlyDigits(v).slice(0, 11);
  return d
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
};

const formatMoney = (v: string) => {
  const d = onlyDigits(v);
  if (!d) return "";
  const num = parseInt(d, 10) / 100;
  return num.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

const parseMoney = (formatted: string): number => {
  const d = onlyDigits(formatted);
  return d ? parseInt(d, 10) / 100 : 0;
};

const Contribute = () => {
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [cpf, setCpf] = useState("");
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const method = "pix" as const;
  const [boost, setBoost] = useState(false);
  const [updates, setUpdates] = useState(true);
  const [copiedPix, setCopiedPix] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const contribution = parseMoney(amount);
  const total = contribution + (boost ? 4.99 : 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contribution <= 0) {
      toast.error("Informe um valor de contribuição");
      return;
    }
    if (!name || !email || !phone) {
      toast.error("Preencha todos os campos obrigatórios");
      return;
    }
    setSubmitted(true);
    toast.success("Contribuição registrada! Obrigado por ajudar 💚");
  };

  const copyPix = async () => {
    try {
      await navigator.clipboard.writeText(PIX_QR_PAYLOAD);
      setCopiedPix(true);
      toast.success("Código Pix copiado!");
      setTimeout(() => setCopiedPix(false), 2000);
    } catch {
      toast.error("Não foi possível copiar");
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1 container py-12">
          <div className="max-w-xl mx-auto bg-card rounded-2xl border border-border shadow-elevated p-8 text-center space-y-5 animate-fade-in">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-soft">
              <Heart className="h-8 w-8 text-primary fill-primary" />
            </div>
            <h1 className="text-2xl font-extrabold text-foreground">
              Obrigado, {name.split(" ")[0]}! 💚
            </h1>
            <p className="text-muted-foreground">
              Sua contribuição de{" "}
              <span className="font-bold text-primary">
                {total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
              </span>{" "}
              foi registrada com sucesso.
            </p>

            {method === "pix" && (
              <div className="rounded-xl border border-border bg-muted/60 p-5 space-y-3 text-left">
                <p className="text-xs font-bold uppercase tracking-wide text-primary text-center">
                  Pague com Pix Copia e Cola
                </p>
                <div className="bg-card border border-border rounded-lg p-3 font-mono text-xs break-all text-foreground/80">
                  {PIX_QR_PAYLOAD}
                </div>
                <button
                  onClick={copyPix}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary-hover px-4 py-3 text-sm font-bold transition-colors"
                >
                  {copiedPix ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copiedPix ? "Código copiado!" : "Copiar código Pix"}
                </button>
              </div>
            )}

            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-hover"
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar para a campanha
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 container py-6 sm:py-10">
        <div className="max-w-3xl mx-auto">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar para a campanha
          </Link>

          <p className="text-sm text-muted-foreground mb-2">
            Já doou no Vakinha?{" "}
            <a href="#" className="text-primary font-semibold underline-offset-4 hover:underline">
              Clique aqui
            </a>
          </p>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground">
            Tratamento Nalinha
          </h1>
          <p className="text-sm text-muted-foreground mt-1">ID 6054976</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            {/* Personal */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-1.5">
                  Telefone (WhatsApp)
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(formatPhone(e.target.value))}
                  placeholder="(00) 00000 0000"
                  required
                  className="w-full h-12 px-4 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-1.5">
                  E-mail
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Insira o seu melhor e-mail"
                  required
                  className="w-full h-12 px-4 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-1.5">CPF</label>
                <input
                  type="text"
                  value={cpf}
                  onChange={(e) => setCpf(formatCPF(e.target.value))}
                  placeholder="000.000.000-00"
                  required
                  className="w-full h-12 px-4 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-1.5">
                  Nome completo
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Insira seu nome de registro"
                  required
                  className="w-full h-12 px-4 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                />
              </div>
            </div>

            {/* Amount */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-1.5">
                Valor da contribuição
              </label>
              <div className="flex">
                <span className="flex items-center justify-center px-4 h-12 rounded-l-lg border border-r-0 border-border bg-muted text-sm font-bold text-muted-foreground">
                  R$
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={amount}
                  onChange={(e) => setAmount(formatMoney(e.target.value))}
                  placeholder="0,00"
                  className="w-full h-12 px-4 rounded-r-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                />
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {presetAmounts.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setAmount(formatMoney(String(v * 100)))}
                    className="px-4 py-2 rounded-lg border border-border bg-card text-sm font-semibold text-foreground hover:border-primary hover:text-primary transition"
                  >
                    R$ {v}
                  </button>
                ))}
              </div>
            </div>

            {/* Payment method - Pix only */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Forma de pagamento
              </label>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  className="flex items-center gap-3 px-5 py-3 rounded-lg border-2 border-primary bg-primary text-primary-foreground text-sm font-semibold transition shadow-card"
                >
                  <span className="relative flex h-5 w-5 items-center justify-center rounded-full border-2 border-primary-foreground bg-primary">
                    <span className="h-2.5 w-2.5 rounded-full bg-primary-foreground" />
                  </span>
                  Pix
                </button>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Pagamento instantâneo, sem taxas extras.
              </p>
            </div>

            {/* Boost */}
            <label className="block rounded-xl border border-primary/30 bg-primary-soft p-4 cursor-pointer">
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={boost}
                  onChange={(e) => setBoost(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-primary"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-primary text-primary-foreground px-2.5 py-1 text-xs font-bold uppercase">
                      <Sparkles className="h-3.5 w-3.5" />
                      Turbine sua doação
                    </span>
                    <span className="text-sm font-bold text-primary">+ R$ 4,99</span>
                  </div>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2 text-xs">
                    <div className="rounded-lg bg-card border border-border p-2.5">
                      <p className="font-bold text-foreground">5 números da sorte</p>
                      <p className="text-muted-foreground">Concorra a sorteios mensais.</p>
                    </div>
                    <div className="rounded-lg bg-card border border-border p-2.5">
                      <p className="font-bold text-foreground">5 corações</p>
                      <p className="text-muted-foreground">Destaque sua vaquinha na plataforma.</p>
                    </div>
                  </div>
                </div>
              </div>
            </label>

            {/* Totals */}
            <div className="rounded-xl border border-border bg-muted/40 p-4 space-y-1.5">
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Contribuição:</span>
                <span className="font-semibold text-foreground">
                  {contribution.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold pt-1.5 border-t border-border">
                <span className="text-foreground">Total:</span>
                <span className="text-primary">
                  {total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                </span>
              </div>
            </div>

            <label className="flex items-start gap-2.5 text-sm text-foreground/80 cursor-pointer">
              <input
                type="checkbox"
                checked={updates}
                onChange={(e) => setUpdates(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-primary"
              />
              <span>
                Quero receber atualizações desta vaquinha e de outras iniciativas.{" "}
                <span className="block text-xs text-muted-foreground mt-0.5">
                  Respeitamos sua privacidade. Apenas e-mails e WhatsApp importantes.
                </span>
              </span>
            </label>

            <Button type="submit" variant="vakinha" size="vakinhaLg" className="w-full text-base">
              CONTRIBUIR
            </Button>

            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <Shield className="h-4 w-4 text-primary" />
              Pagamento 100% seguro · Doação Protegida pela Vakinha
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Contribute;
