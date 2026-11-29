import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { CostCalculator } from "@/components/CostCalculator";
import { Calculator } from "lucide-react";
import SEO from "@/components/SEO";

const CostCalculatorPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      <SEO
        title="AI Cost Calculator (for makers) | Tropical AI Chef"
        description="A tool for developers and founders modelling the running cost of an AI recipe generator."
        noIndex
      />
      <Navigation />
      <div className="container mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 gradient-fresh bg-clip-text text-transparent flex items-center justify-center gap-2">
            <Calculator className="w-6 h-6" />
            AI Cost Calculator
          </h2>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            A maker's tool, not a customer feature. It models what AI recipe
            generation costs to run at scale, for developers and founders
            building something similar.
          </p>
          <p className="mt-3 text-xs text-muted-foreground">
            Figures are estimates from published API pricing; your own bill will
            differ with caching, retries and model choice.
          </p>
        </div>
        <CostCalculator />
      </div>
      <Footer />
    </div>
  );
};

export default CostCalculatorPage;