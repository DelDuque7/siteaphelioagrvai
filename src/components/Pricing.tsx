import { Button } from "@/components/ui/button";

const Pricing = () => {
  return (
    <section id="planos" className="py-24 lg:py-32 bg-background relative">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground text-center mb-4">
          Planos
        </h2>

        <p className="text-muted-foreground text-center mb-8 text-lg max-w-2xl mx-auto">
          Implementação + mensalidade (recorrência) — definidos no diagnóstico, de acordo com o momento do seu negócio.
        </p>

        <div className="flex justify-center">
          <Button variant="hero" size="lg" asChild>
            <a href="#agendar">Agendar diagnóstico</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
