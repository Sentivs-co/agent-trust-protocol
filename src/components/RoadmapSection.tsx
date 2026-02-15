const phases = [
  {
    phase: "Phase 1",
    status: "Current",
    items: [
      "Publish spec v0.1",
      "Release reference identity library (Python)",
      "Launch verification API",
    ],
  },
  {
    phase: "Phase 2",
    status: "Next",
    items: [
      "Introduce federated attestation format",
      "Recruit early service partners",
    ],
  },
  {
    phase: "Phase 3",
    status: "Future",
    items: [
      "Standardization working group",
      "Governance formation",
      "Multi-issuer ecosystem",
    ],
  },
];

const RoadmapSection = () => {
  return (
    <section className="py-24 px-6 border-t border-border">
      <div className="container max-w-5xl">
        <span className="text-sm font-mono text-primary uppercase tracking-wider">Roadmap</span>
        <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-12">
          Path to <span className="gradient-text">adoption</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-4">
          {phases.map((p, i) => (
            <div key={i} className="p-6 rounded-lg border border-border bg-card relative overflow-hidden">
              {i === 0 && <div className="absolute top-0 left-0 right-0 h-0.5 bg-primary" />}
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono font-bold text-lg">{p.phase}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-mono ${
                  i === 0 ? 'bg-primary/10 text-primary' : 'bg-secondary text-muted-foreground'
                }`}>
                  {p.status}
                </span>
              </div>
              <ul className="space-y-2">
                {p.items.map((item, j) => (
                  <li key={j} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-primary mt-1.5 text-[6px]">●</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RoadmapSection;
