import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  Zap, 
  Database, 
  Brain, 
  Shield, 
  ArrowRight,
  Cpu,
  Network,
  Target,
  Lock
} from "lucide-react";

const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      icon: Database,
      title: "Data Ingestion",
      description: "Transaction data is collected and preprocessed for quantum analysis",
      details: "Our system ingests transaction data from multiple sources, normalizing and preparing it for quantum feature encoding."
    },
    {
      icon: Zap,
      title: "Quantum Encoding",
      description: "Data is embedded into quantum feature space for enhanced pattern recognition",
      details: "Classical features are mapped to quantum states using variational quantum circuits, enabling exploration of exponentially large feature spaces."
    },
    {
      icon: Brain,
      title: "QML Processing",
      description: "Quantum machine learning algorithms analyze patterns invisible to classical methods",
      details: "Quantum kernel methods and variational quantum classifiers identify complex fraud patterns through quantum interference and entanglement."
    },
    {
      icon: Shield,
      title: "Anomaly Detection",
      description: "Real-time scoring and classification of transaction anomalies",
      details: "The system outputs confidence scores and detailed explanations for each detected anomaly."
    }
  ];

  const techStack = [
    { name: "PennyLane", description: "Quantum ML framework", color: "text-quantum-blue" },
    { name: "Scikit-learn", description: "Classical ML baseline", color: "text-quantum-green" },
    { name: "Qiskit", description: "Quantum computing SDK", color: "text-quantum-purple" },
    { name: "TensorFlow", description: "Neural network processing", color: "text-quantum-pink" },
    { name: "Flask/FastAPI", description: "Backend API services", color: "text-quantum-orange" }
  ];

  const faqs = [
    {
      question: "What is Quantum Machine Learning?",
      answer: "Quantum Machine Learning combines quantum computing principles with classical ML algorithms. It leverages quantum phenomena like superposition and entanglement to process information in ways impossible with classical computers, potentially offering exponential speedups for certain types of problems."
    },
    {
      question: "Why is QML better for fraud detection?",
      answer: "QML excels at pattern recognition in high-dimensional spaces. Fraud patterns often exist in complex feature relationships that are difficult for classical algorithms to detect. Quantum algorithms can explore exponentially larger feature spaces and identify subtle correlations that indicate fraudulent behavior."
    },
    {
      question: "Is quantum processing secure?",
      answer: "Yes, quantum processing can actually enhance security. Quantum states are inherently difficult to intercept or copy without detection. Our quantum algorithms also provide additional layers of data privacy through quantum encryption techniques."
    },
    {
      question: "How fast is the detection?",
      answer: "Our hybrid quantum-classical system provides real-time detection with sub-second response times. While full quantum computers are still evolving, our current implementation uses quantum-inspired algorithms optimized for existing hardware."
    },
    {
      question: "What data do you need?",
      answer: "We require transaction data including amounts, timestamps, locations, merchant categories, and user identifiers. The system works with standard banking and payment processor data formats."
    }
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold tracking-tight mb-4">
            How <span className="text-foreground">QuantumGuard</span> Works
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Understanding the quantum advantage in fraud detection through advanced machine learning
          </p>
        </div>

        {/* Process Steps */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">Detection Process</h2>
          <div className="grid gap-6 lg:grid-cols-4">
            {steps.map((step, index) => (
              <Card 
                key={step.title}
                className={`glass cursor-pointer transition-all duration-300 ${
                  activeStep === index ? 'ring-2 ring-primary shadow-quantum' : 'hover-lift'
                }`}
                onClick={() => setActiveStep(index)}
              >
                <CardContent className="p-6 text-center">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-primary">
                    <step.icon className="h-6 w-6 text-foreground" />
                  </div>
                  <h3 className="font-semibold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{step.description}</p>
                  {activeStep === index && (
                    <p className="text-xs text-foreground bg-card/50 p-2 rounded">
                      {step.details}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Quantum vs Classical Comparison */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">Quantum vs Classical Approach</h2>
          <div className="grid gap-8 lg:grid-cols-2">
            <Card className="glass">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Cpu className="h-5 w-5 text-muted-foreground" />
                  <span>Classical Machine Learning</span>
                </CardTitle>
                <CardDescription>Traditional approach limitations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Target className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Linear feature space exploration</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Network className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Limited pattern complexity</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Lock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Higher false positive rates</span>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-muted/20">
                  <p className="text-sm">Accuracy: ~71%</p>
                </div>
              </CardContent>
            </Card>

            <Card className="glass ring-2 ring-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Zap className="h-5 w-5 text-primary" />
                  <span>Quantum Machine Learning</span>
                </CardTitle>
                <CardDescription>Quantum-enhanced capabilities</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Target className="h-4 w-4 text-quantum-blue" />
                    <span className="text-sm">Exponential feature space access</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Network className="h-4 w-4 text-quantum-green" />
                    <span className="text-sm">Complex pattern recognition</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Lock className="h-4 w-4 text-quantum-purple" />
                    <span className="text-sm">Superior accuracy & precision</span>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-gradient-primary/20">
                  <p className="text-sm font-medium">Accuracy: ~98.7%</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Technology Stack */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">Technology Stack</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {techStack.map((tech) => (
              <Card key={tech.name} className="glass text-center">
                <CardContent className="p-4">
                  <h3 className={`font-semibold ${tech.color}`}>{tech.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{tech.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">Frequently Asked Questions</h2>
          <div className="max-w-4xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Experience Quantum Detection?</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            See how quantum-enhanced machine learning can transform your fraud detection capabilities
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button variant="professional" size="lg">
              Try Live Demo
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="outline" size="lg">
              View Comparison Results
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;