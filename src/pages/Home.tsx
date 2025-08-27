import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Upload, 
  Play, 
  BookOpen, 
  Shield, 
  Zap, 
  TrendingUp, 
  Clock, 
  Users 
} from "lucide-react";
import quantumHeroImage from "@/assets/quantum-hero.jpg";

const Home = () => {
  const trustedByLogos = [
    { name: "TechBank", color: "text-gray-600" },
    { name: "SecureFinance", color: "text-gray-700" },
    { name: "CryptoTrust", color: "text-gray-600" },
    { name: "NeoPayments", color: "text-gray-700" }
  ];

  const features = [
    {
      icon: Shield,
      title: "Advanced Detection",
      description: "Sophisticated AI algorithms identify fraud patterns invisible to traditional methods"
    },
    {
      icon: Zap,
      title: "Real-Time Processing", 
      description: "Instant analysis of transaction streams with millisecond response times"
    },
    {
      icon: TrendingUp,
      title: "99.8% Accuracy",
      description: "Industry-leading detection rates with minimal false positives"
    },
    {
      icon: Clock,
      title: "Adaptive Learning",
      description: "Continuously evolving models that adapt to new fraud patterns"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(${quantumHeroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge variant="secondary" className="mb-6">
              <Zap className="mr-1 h-3 w-3" />
              AI-Powered Fraud Detection
            </Badge>
            
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Revolutionizing Fraud Detection with{" "}
              <span className="text-foreground">Advanced AI</span>
            </h1>
            
            <p className="mx-auto max-w-3xl text-lg text-muted-foreground sm:text-xl">
              QuantumGuard combines classical AI with advanced algorithms to detect 
              anomalies in transaction patterns in real-time, providing unparalleled accuracy 
              in fraud prevention.
            </p>
            
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button asChild variant="professional" size="lg" className="animate-fade-in-up">
                <Link to="/upload">
                  <Upload className="mr-2 h-5 w-5" />
                  Upload Data
                </Link>
              </Button>
              
              <Button asChild variant="outline" size="lg" className="animate-fade-in-up">
                <Link to="/dashboard">
                  <Play className="mr-2 h-5 w-5" />
                  Try Live Demo
                </Link>
              </Button>
              
              <Button asChild variant="outline" size="lg" className="animate-fade-in-up">
                <Link to="/how-it-works">
                  <BookOpen className="mr-2 h-5 w-5" />
                  Learn How It Works
                </Link>
              </Button>
            </div>
          </div>
        </div>
        
        {/* Professional decorative elements */}
        <div className="absolute top-1/4 left-1/4 h-2 w-2 rounded-full bg-gray-400 opacity-20" />
        <div className="absolute top-1/3 right-1/3 h-1 w-1 rounded-full bg-gray-500 opacity-30" />
        <div className="absolute bottom-1/3 left-1/3 h-3 w-3 rounded-full bg-gray-300 opacity-15" />
      </section>

      {/* Trusted By Section */}
      <section className="py-12 border-y border-border/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-muted-foreground mb-6">Trusted by leading financial institutions</p>
          <div className="flex justify-center items-center space-x-8 lg:space-x-12">
            {trustedByLogos.map((logo, index) => (
              <div key={logo.name} className={`font-semibold text-lg ${logo.color} opacity-60 hover:opacity-100 transition-opacity`}>
                {logo.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Why <span className="text-foreground">QuantumGuard</span>?
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Experience the next generation of fraud detection with advanced machine learning
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <Card key={feature.title} className="card-professional hover-lift group">
                <CardContent className="p-6">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
                    <feature.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Ready to Enhance Your Fraud Detection?
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground mb-8">
            Join the revolution in financial security. Start protecting your transactions with advanced AI today.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button asChild variant="professional" size="lg">
              <Link to="/upload">
                Get Started Now
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/comparison">
                See Performance Comparison
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;