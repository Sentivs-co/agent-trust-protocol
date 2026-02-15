import heroBg from "@/assets/hero-bg.jpg";
import { Shield, ArrowDown } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
      </div>

      <div className="relative z-10 container max-w-5xl text-center px-6 py-32">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-8 animate-fade-up">
          <Shield className="w-4 h-4 text-primary" />
          <span className="text-sm font-mono text-primary">v0.1 — Draft Specification</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
          <span className="gradient-text">Agent Trust</span>
          <br />
          <span className="text-foreground">Protocol</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-4 animate-fade-up" style={{ animationDelay: "0.2s" }}>
          An open identity & trust framework for autonomous AI agents.
        </p>

        <p className="text-sm md:text-base text-muted-foreground/70 max-w-xl mx-auto mb-10 animate-fade-up" style={{ animationDelay: "0.3s" }}>
          Decentralized identity. Federated trust. Local enforcement.
          <br />
          The internet needs a machine-native trust layer.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up" style={{ animationDelay: "0.4s" }}>
          <a href="#architecture" className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors">
            Read the Spec
          </a>
          <a href="" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-8 py-3 rounded-lg border border-border text-foreground hover:bg-secondary transition-colors">
            GitHub(Soon)
          </a>
        </div>

        <a href="#problem" className="inline-block mt-20 text-muted-foreground hover:text-primary transition-colors animate-pulse-glow">
          <ArrowDown className="w-6 h-6" />
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
