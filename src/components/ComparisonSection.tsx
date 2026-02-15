import { Check, X } from "lucide-react";

const comparisons = [
  {
    system: "Traditional OAuth",
    limitation: "Authenticates applications, not autonomous agents",
    atp: "Authenticates autonomous agents across services",
  },
  {
    system: "Bot Detection",
    limitation: "Reactive, heuristic-based detection",
    atp: "Declarative cryptographic identity",
  },
  {
    system: "Blockchain Identity",
    limitation: "Requires global consensus and tokenization",
    atp: "Off-chain, no tokenization required",
  },
];

const ComparisonSection = () => {
  return (
    <section className="py-24 px-6 border-t border-border">
      <div className="container max-w-5xl">
        <span className="text-sm font-mono text-primary uppercase tracking-wider">Comparison</span>
        <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-12">
          Why not existing systems?
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-4 pr-4 text-muted-foreground font-mono text-xs uppercase">System</th>
                <th className="text-left py-4 pr-4 text-muted-foreground font-mono text-xs uppercase">Limitation</th>
                <th className="text-left py-4 text-muted-foreground font-mono text-xs uppercase">ATP Approach</th>
              </tr>
            </thead>
            <tbody>
              {comparisons.map((c, i) => (
                <tr key={i} className="border-b border-border/50">
                  <td className="py-4 pr-4 font-semibold">{c.system}</td>
                  <td className="py-4 pr-4 text-muted-foreground">
                    <span className="inline-flex items-center gap-2">
                      <X className="w-3.5 h-3.5 text-destructive shrink-0" />
                      {c.limitation}
                    </span>
                  </td>
                  <td className="py-4 text-foreground">
                    <span className="inline-flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-primary shrink-0" />
                      {c.atp}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;
