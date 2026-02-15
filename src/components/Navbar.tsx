import { Shield } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-lg">
      <div className="container max-w-5xl flex items-center justify-between h-14 px-6">
        <a href="#" className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary" />
          <span className="font-display font-bold text-sm">ATP</span>
        </a>
        <div className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
          <a href="#problem" className="hover:text-foreground transition-colors">Problem</a>
          <a href="#architecture" className="hover:text-foreground transition-colors">Architecture</a>
          <a href="" target="_blank" rel="noopener noreferrer" className="px-4 py-1.5 rounded-md border border-border hover:border-primary/30 text-foreground transition-colors text-xs font-mono">
            GitHub(Soon)
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
