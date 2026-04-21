import { Header } from "@/components/vakinha/Header";
import { CampaignContent } from "@/components/vakinha/CampaignContent";
import { DonationCard } from "@/components/vakinha/DonationCard";
import { RelatedCampaigns } from "@/components/vakinha/RelatedCampaigns";
import { Footer } from "@/components/vakinha/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    document.title = "Tratamento Nalinha — Vakinha";
    const meta =
      document.querySelector('meta[name="description"]') ||
      Object.assign(document.createElement("meta"), { name: "description" });
    meta.setAttribute(
      "content",
      "Ajude a Nalinha a fazer a cirurgia que precisa. Vaquinha solidária para tratamento veterinário em Santos/SP."
    );
    if (!meta.parentNode) document.head.appendChild(meta);
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1">
        <div className="container py-6 sm:py-10">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <CampaignContent />
            </div>
            <div className="lg:col-span-4">
              <DonationCard />
            </div>
          </div>
        </div>

        <RelatedCampaigns />
      </main>

      <Footer />

      {/* Mobile sticky bottom CTA */}
      <div className="lg:hidden sticky bottom-0 z-40 border-t border-border bg-card/95 backdrop-blur p-3 shadow-elevated">
        <Button asChild variant="vakinha" size="vakinhaLg" className="w-full">
          <Link to="/vaquinha/tratamento-nalinha/contribua">Quero Ajudar</Link>
        </Button>
      </div>
    </div>
  );
};

export default Index;
