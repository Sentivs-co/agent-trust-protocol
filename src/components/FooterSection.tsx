import { Shield } from "lucide-react";

const FooterSection = () => {
  return (
    <footer className="py-16 px-6 border-t border-border">
      <div className="container max-w-5xl">
        <div className="text-center mb-12">
          <p className="text-lg md:text-xl text-muted-foreground italic max-w-lg mx-auto">
            "Identity should be self-sovereign. Trust should be federated. Enforcement should remain local."
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-border">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            <span className="font-display font-bold">ATP</span>
            <span className="text-xs text-muted-foreground font-mono">v0.1</span>
          </div>
          <p className="text-xs text-muted-foreground">
            By Sentivs · Agent Trust Protocol · Open Standard
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
