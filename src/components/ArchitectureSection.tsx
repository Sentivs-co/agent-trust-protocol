const layers = [
  {
    num: "01",
    title: "Agent Identity Layer",
    desc: "Ed25519 key pair generation. Agent ID derived from SHA256(public_key). Self-published signed metadata documents.",
    code: `agent_id = SHA256(public_key)

// Agent Document
{
  public_key,
  capabilities,
  organization,
  contact_endpoint,
  policy_declaration,
  timestamp,
  signature
}`,
  },
  {
    num: "02",
    title: "Trust Attestation Layer",
    desc: "Federated trust via signed attestations from any entity — API providers, security firms, marketplaces, infrastructure platforms.",
    code: `{
  agent_id,
  issuer_id,
  rating: "trusted",
  context: "api_rate_compliance",
  issued_at,
  expires_at,
  signature
}`,
  },
  {
    num: "03",
    title: "Service Enforcement Layer",
    desc: "Each service provider independently verifies signatures, checks revocations, evaluates attestations, and applies local policy.",
    code: `// Enforcement outcomes:
→ Allow
→ Rate limit
→ Sandbox
→ Require additional auth
→ Deny`,
  },
];

const ArchitectureSection = () => {
  return (
    <section id="architecture" className="py-24 px-6 border-t border-border">
      <div className="container max-w-5xl">
        <span className="text-sm font-mono text-primary uppercase tracking-wider">Architecture</span>
        <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-12">
          Three independent <span className="gradient-text">layers</span>
        </h2>

        <div className="space-y-6">
          {layers.map((layer, i) => (
            <div key={i} className="grid md:grid-cols-2 gap-6 p-6 rounded-lg border border-border bg-card hover:border-primary/20 transition-all">
              <div>
                <span className="text-xs font-mono text-primary/60">Layer {layer.num}</span>
                <h3 className="text-xl font-bold mt-1 mb-3">{layer.title}</h3>
                <p className="text-sm text-muted-foreground">{layer.desc}</p>
              </div>
              <div className="bg-background rounded-lg p-4 border border-border overflow-x-auto">
                <pre className="text-xs font-mono text-primary/80 whitespace-pre">{layer.code}</pre>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ArchitectureSection;
