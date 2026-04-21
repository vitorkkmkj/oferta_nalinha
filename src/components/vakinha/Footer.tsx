import { Heart, Facebook, Instagram, Youtube, Twitter, Shield, Clock } from "lucide-react";

const linksColumns = [
  {
    title: "Vakinha",
    links: ["Como funciona", "Vaquinhas em destaque", "Categorias", "Para empresas", "Blog"],
  },
  {
    title: "Dúvidas",
    links: ["Central de ajuda", "Segurança", "Taxas", "Termos de uso", "Política de privacidade"],
  },
  {
    title: "Contato",
    links: ["Fale conosco", "Imprensa", "Trabalhe conosco", "Parcerias"],
  },
];

export const Footer = () => {
  return (
    <footer className="bg-footer text-footer-foreground">
      <div className="container py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-5">
            <a href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Heart className="h-5 w-5 fill-current" />
              </div>
              <span className="text-xl font-extrabold tracking-tight">
                vakinha<span className="text-primary">.</span>
              </span>
            </a>
            <p className="text-sm text-footer-muted max-w-xs leading-relaxed">
              A maior plataforma de financiamento coletivo do Brasil. Transforme
              ideias em realidade com a ajuda de pessoas como você.
            </p>
            <div className="flex items-center gap-3">
              {[Facebook, Instagram, Youtube, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Rede social"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 hover:bg-primary transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {linksColumns.map((col) => (
              <div key={col.title} className="space-y-3">
                <h4 className="text-sm font-bold uppercase tracking-wide">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="text-sm text-footer-muted hover:text-primary transition-colors"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Apps & security */}
          <div className="lg:col-span-3 space-y-5">
            <div className="space-y-2">
              <h4 className="text-sm font-bold uppercase tracking-wide">Atendimento</h4>
              <div className="flex items-start gap-2 text-sm text-footer-muted">
                <Clock className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                <div>
                  <p>Seg a Sex</p>
                  <p>09h às 18h</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-footer-muted">
                <Shield className="h-4 w-4 text-primary" />
                <span>Site 100% seguro</span>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-bold uppercase tracking-wide">Baixe o app</h4>
              <div className="space-y-2">
                {["App Store", "Google Play"].map((store) => (
                  <a
                    key={store}
                    href="#"
                    className="flex items-center justify-center rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold hover:border-primary hover:bg-primary/10 transition-colors"
                  >
                    {store}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 text-center text-xs text-footer-muted">
          © {new Date().getFullYear()} Vakinha · Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};
