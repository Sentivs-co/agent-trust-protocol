import { AlertTriangle, Bot, KeyRound, Globe, Lock } from "lucide-react";

const problems = [
  { icon: Bot, text: "Autonomous AI agents acting without verifiable identity" },
  { icon: KeyRound, text: "No persistent, portable identity across services" },
  { icon: Globe, text: "No machine-native reputation or trust framework" },
  { icon: Lock, text: "Growing tension between open access and abuse prevention" },
];

const risks = [
  "Closed AI ecosystems",
  "Platform-controlled agent monopolies",
  "Excessive API lockdowns",
  "Increased adversarial bot detection",
];

const ProblemSection = () => {
  return (
    <section id="problem" className="py-24 px-6">
      <div className="container max-w-5xl">
        <div className="flex items-center gap-3 mb-4">
          <AlertTriangle className="w-5 h-5 text-primary" />
          <span className="text-sm font-mono text-primary uppercase tracking-wider">The Problem</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          The internet wasn't built for <span className="gradient-text">autonomous agents</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mb-12">
          Existing mechanisms — API keys, OAuth tokens, IP filtering — are insufficient for persistent, portable agent identity. Without intervention, the ecosystem risks fragmentation.
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-12">
          {problems.map((p, i) => (
            <div key={i} className="flex items-start gap-4 p-5 rounded-lg border border-border bg-card hover:border-primary/30 hover:glow-border transition-all">
              <p.icon className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <span className="text-sm text-foreground">{p.text}</span>
            </div>
          ))}
        </div>

        <div className="p-6 rounded-lg border border-destructive/20 bg-destructive/5">
          <p className="text-sm font-semibold text-destructive mb-3">Without intervention:</p>
          <div className="flex flex-wrap gap-2">
            {risks.map((r, i) => (
              <span key={i} className="text-xs px-3 py-1.5 rounded-full border border-destructive/20 text-muted-foreground">{r}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
