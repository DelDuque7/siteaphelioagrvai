import { useLocation, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MessageCircle, CheckCircle } from "lucide-react";
import { buildWhatsAppLink, defaultWhatsAppMessage, STORAGE_KEYS } from "@/lib/aphelio-config";

interface LocationState {
  waLink?: string;
  nome?: string;
}

type StoredLead = {
  nome: string;
  empresa: string;
  whatsapp: string;
  segmento: string;
  dor: string;
};

const ThankYou = () => {
  const location = useLocation();
  const state = (location.state as LocationState) || {};

  const rawLead = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEYS.lead) : null;
  const lead: StoredLead | null = rawLead ? (JSON.parse(rawLead) as StoredLead) : null;

  const waLink =
    state.waLink ||
    (typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEYS.wa) : null) ||
    buildWhatsAppLink(defaultWhatsAppMessage());

  const nome = state.nome || lead?.nome || "";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-main relative py-20">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-decorative-circle pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl mx-auto">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={32} className="text-primary" />
            </div>

            <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              {nome ? `Recebido, ${nome}!` : "Recebido ✅"}
            </h1>

            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Agora é só continuar no WhatsApp. A mensagem já vai com seus dados para acelerar seu diagnóstico.
            </p>

            <Button variant="hero" size="xl" asChild>
              <a href={waLink} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2" size={20} />
                Continuar no WhatsApp
              </a>
            </Button>
          </div>

          <div className="mt-10 bg-card border border-border rounded-xl p-6">
            <h2 className="font-heading text-lg font-semibold text-foreground mb-4">Resumo do diagnóstico</h2>

            {lead ? (
              <div className="space-y-2 text-sm text-muted-foreground leading-relaxed">
                <div><span className="text-foreground font-medium">• Nome:</span> {lead.nome}</div>
                <div><span className="text-foreground font-medium">• Empresa:</span> {lead.empresa}</div>
                <div><span className="text-foreground font-medium">• WhatsApp:</span> {lead.whatsapp}</div>
                <div><span className="text-foreground font-medium">• Segmento:</span> {lead.segmento}</div>
                <div><span className="text-foreground font-medium">• Dor principal:</span> {lead.dor}</div>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Não encontrei seus dados por aqui. Volte para o site e preencha o formulário.
              </p>
            )}

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Button variant="hero" asChild className="w-full sm:w-auto">
                <a href={waLink} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2" size={18} />
                  Continuar no WhatsApp
                </a>
              </Button>
              <Button variant="heroOutline" asChild className="w-full sm:w-auto">
                <Link to="/#agendar">Editar informações</Link>
              </Button>
            </div>

            <p className="text-xs text-muted-foreground mt-4">
              Se você caiu aqui por engano, volte e envie o formulário novamente.
            </p>
          </div>

          <div className="mt-8 text-center">
            <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              ← Voltar para o site
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThankYou;
