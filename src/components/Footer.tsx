import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Mail,
  Zap,
  Award,
  Users
} from "lucide-react";

const Footer = () => {
  const socialLinks = [
    { icon: Github, href: "https://github.com/quantumguard", label: "GitHub" },
    { icon: Linkedin, href: "https://linkedin.com/company/quantumguard", label: "LinkedIn" },
    { icon: Twitter, href: "https://twitter.com/quantumguard", label: "Twitter" }
  ];

  const footerLinks = [
    {
      title: "Product",
      links: [
        { name: "Upload Data", href: "/upload" },
        { name: "Dashboard", href: "/dashboard" },
        { name: "How It Works", href: "/how-it-works" },
        { name: "Comparison", href: "/comparison" }
      ]
    },
    {
      title: "Company",
      links: [
        { name: "About Us", href: "/about" },
        { name: "Team", href: "/team" },
        { name: "Careers", href: "/careers" },
        { name: "Contact", href: "/contact" }
      ]
    },
    {
      title: "Resources",
      links: [
        { name: "Documentation", href: "/docs" },
        { name: "API Reference", href: "/api" },
        { name: "Research Papers", href: "/research" },
        { name: "Blog", href: "/blog" }
      ]
    }
  ];

  return (
    <footer className="border-t border-border/50 bg-card/20 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid gap-8 lg:grid-cols-4">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="relative">
              <Zap className="h-8 w-8 text-primary" />
            </div>
            <span className="font-bold text-xl text-foreground">QuantumGuard</span>
            </Link>
            <p className="text-muted-foreground text-sm mb-6 max-w-xs">
              Revolutionary fraud detection platform powered by Advanced Machine Learning and AI.
            </p>
            
            {/* Hackathon Badge */}
            <div className="flex items-center space-x-2 mb-4">
              <Award className="h-4 w-4 text-foreground" />
              <span className="text-sm font-medium">Tech Awards 2024</span>
            </div>
            
            {/* Team Info */}
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Built by QuantumGuard Team</span>
            </div>
          </div>

          {/* Links Sections */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold mb-3">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link 
                      to={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
          <div className="flex flex-col space-y-2 sm:flex-row sm:items-center sm:space-y-0 sm:space-x-6">
            <p className="text-sm text-muted-foreground">
              © 2024 QuantumGuard. All rights reserved.
            </p>
            <div className="flex items-center space-x-4 text-sm">
              <Link to="/privacy" className="text-muted-foreground hover:text-foreground transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-muted-foreground hover:text-foreground transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>

          {/* Social Links & Contact */}
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm" asChild>
              <a href="mailto:contact@quantumguard.ai" className="flex items-center space-x-1">
                <Mail className="h-4 w-4" />
                <span>Contact</span>
              </a>
            </Button>
            
            <div className="flex items-center space-x-2">
              {socialLinks.map((social) => (
                <Button key={social.label} variant="ghost" size="sm" asChild>
                  <a 
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                  >
                    <social.icon className="h-4 w-4" />
                  </a>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;