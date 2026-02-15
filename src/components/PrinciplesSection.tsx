import { Fingerprint, Network, ShieldCheck, Lock, Layers } from "lucide-react";

const principles = [
  {
    icon: Fingerprint,
    title: "Self-Sovereign Identity",
    desc: "Agents generate and control their own cryptographic identities without central issuance.",
  },
  {
    icon: Network,
    title: "Federated Trust",
    desc: "Multiple entities issue verifiable attestations. No single authority dictates trust.",
  },
  {
    icon: ShieldCheck,
    title: "Local Enforcement",
    desc: "Service providers retain complete control over access decisions and policy enforcement.",
  },
  {
    icon: Lock,
    title: "Cryptographic Verifiability",
    desc: "All identity and trust signals verifiable via public-key cryptography.",
  },
  {
    icon: Layers,
    title: "Incremental Adoption",
    desc: "Deployable without blockchain or global consensus systems.",
  },
];

const PrinciplesSection = () => {
  return (
    <section className="py-24 px-6 border-t border-border">
      <div className="container max-w-5xl">
        <span className="text-sm font-mono text-primary uppercase tracking-wider">Design Principles</span>
        <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-12">
          Built on <span className="gradient-text">five pillars</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {principles.map((p, i) => (
            <div key={i} className={`p-6 rounded-lg border border-border bg-card hover:border-primary/30 transition-all ${i === 4 ? 'md:col-span-2 lg:col-span-1' : ''}`}>
              <p.icon className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-semibold text-lg mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PrinciplesSection;
