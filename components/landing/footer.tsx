import Link from "next/link";
import { Play, Twitter, Github, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background pt-16 pb-8 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
        <div className="col-span-1 md:col-span-1 block">
          <Link href="/" className="flex items-center gap-2 mb-4">
            <div className="flex bg-primary text-primary-foreground p-1 rounded-md">
              <Play size={18} className="fill-current" />
            </div>
            <span className="text-lg font-semibold tracking-tight">ClipPilot</span>
          </Link>
          <p className="text-sm text-muted-foreground mb-6 max-w-sm">
            The all-in-one AI video generator and scheduler for modern SaaS growth teams and creators.
          </p>
          <div className="flex items-center gap-4 text-muted-foreground">
            <Link href="#" className="hover:text-foreground transition-colors">
              <Twitter size={20} />
            </Link>
            <Link href="#" className="hover:text-foreground transition-colors">
              <Github size={20} />
            </Link>
            <Link href="#" className="hover:text-foreground transition-colors">
              <Linkedin size={20} />
            </Link>
          </div>
        </div>

        <div>
          <h3 className="font-medium mb-4">Product</h3>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li><Link href="#" className="hover:text-foreground transition-colors">AI Generator</Link></li>
            <li><Link href="#" className="hover:text-foreground transition-colors">Auto-Scheduler</Link></li>
            <li><Link href="#" className="hover:text-foreground transition-colors">Integrations</Link></li>
            <li><Link href="#" className="hover:text-foreground transition-colors">Pricing</Link></li>
            <li><Link href="#" className="hover:text-foreground transition-colors">Changelog</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-medium mb-4">Resources</h3>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li><Link href="#" className="hover:text-foreground transition-colors">Documentation</Link></li>
            <li><Link href="#" className="hover:text-foreground transition-colors">Blog</Link></li>
            <li><Link href="#" className="hover:text-foreground transition-colors">Community</Link></li>
            <li><Link href="#" className="hover:text-foreground transition-colors">Help Center</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-medium mb-4">Company</h3>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li><Link href="#" className="hover:text-foreground transition-colors">About Us</Link></li>
            <li><Link href="#" className="hover:text-foreground transition-colors">Careers</Link></li>
            <li><Link href="#" className="hover:text-foreground transition-colors">Privacy Policy</Link></li>
            <li><Link href="#" className="hover:text-foreground transition-colors">Terms of Service</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto pt-8 border-t border-border/40 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} ClipPilot. All rights reserved.</p>
        <p>Built for modern growth teams.</p>
      </div>
    </footer>
  );
}
