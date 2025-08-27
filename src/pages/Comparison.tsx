import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Zap, 
  Cpu, 
  BarChart3, 
  Timer, 
  Target,
  TrendingUp,
  PlayCircle,
  Award
} from "lucide-react";

const Comparison = () => {
  const [isRunning, setIsRunning] = useState(false);

  // Mock benchmark data
  const benchmarkResults = {
    quantum: {
      accuracy: 98.7,
      precision: 96.4,
      recall: 94.8,
      f1Score: 95.6,
      inferenceTime: 0.12,
      falsePositives: 2.3,
      falseNegatives: 1.8
    },
    classical: {
      accuracy: 71.2,
      precision: 68.9,
      recall: 72.1,
      f1Score: 70.5,
      inferenceTime: 0.08,
      falsePositives: 12.1,
      falseNegatives: 15.8
    }
  };

  const testDatasets = [
    {
      name: "Credit Card Fraud",
      size: "284,807 transactions",
      fraudRate: "0.172%",
      quantumAccuracy: 99.2,
      classicalAccuracy: 72.4
    },
    {
      name: "Bank Transfer Anomalies", 
      size: "156,943 transfers",
      fraudRate: "0.089%",
      quantumAccuracy: 97.8,
      classicalAccuracy: 69.1
    },
    {
      name: "E-commerce Transactions",
      size: "542,119 purchases", 
      fraudRate: "0.231%",
      quantumAccuracy: 98.9,
      classicalAccuracy: 73.7
    }
  ];

  const handleRunComparison = () => {
    setIsRunning(true);
    // Simulate comparison run
    setTimeout(() => setIsRunning(false), 3000);
  };

  return (
    <div className="min-h-screen py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-4">
            Performance Comparison
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Side-by-side analysis of quantum vs classical fraud detection models
          </p>
        </div>

        {/* Live Comparison Section */}
        <Card className="card-professional mb-12">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <PlayCircle className="h-6 w-6 text-primary" />
              <span>Run Live Comparison</span>
            </CardTitle>
            <CardDescription>
              Test both models on the same dataset and view real-time results
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="flex items-center space-x-4">
                <Badge variant="outline">Sample Dataset: 10,000 transactions</Badge>
                <Badge variant="secondary">Fraud Rate: 0.18%</Badge>
              </div>
              <Button 
                variant="professional" 
                onClick={handleRunComparison}
                disabled={isRunning}
                className="min-w-[140px]"
              >
                {isRunning ? (
                  <>
                    <Zap className="mr-2 h-4 w-4 animate-spin" />
                    Running...
                  </>
                ) : (
                  <>
                    <PlayCircle className="mr-2 h-4 w-4" />
                    Run Test
                  </>
                )}
              </Button>
            </div>
            
            {isRunning && (
              <div className="mt-6 space-y-4">
                <div className="flex justify-between text-sm">
                  <span>Processing dataset...</span>
                  <span>75%</span>
                </div>
                <Progress value={75} className="w-full" />
              </div>
            )}
          </CardContent>
        </Card>

        {/* Main Comparison */}
        <Tabs defaultValue="performance" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="performance">Performance Metrics</TabsTrigger>
            <TabsTrigger value="datasets">Test Datasets</TabsTrigger>
            <TabsTrigger value="analysis">Analysis</TabsTrigger>
          </TabsList>

          <TabsContent value="performance" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Quantum Model Results */}
              <Card className="glass ring-2 ring-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Zap className="h-5 w-5 text-primary" />
                    <span>Quantum Model</span>
                    <Award className="h-4 w-4 text-quantum-green ml-auto" />
                  </CardTitle>
                  <CardDescription>Quantum-enhanced machine learning results</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-quantum-blue">
                        {benchmarkResults.quantum.accuracy}%
                      </div>
                      <p className="text-sm text-muted-foreground">Accuracy</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-quantum-green">
                        {benchmarkResults.quantum.precision}%
                      </div>
                      <p className="text-sm text-muted-foreground">Precision</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Recall</span>
                      <span className="font-medium">{benchmarkResults.quantum.recall}%</span>
                    </div>
                    <Progress value={benchmarkResults.quantum.recall} className="h-2" />
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm">F1-Score</span>
                      <span className="font-medium">{benchmarkResults.quantum.f1Score}%</span>
                    </div>
                    <Progress value={benchmarkResults.quantum.f1Score} className="h-2" />
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                    <div>
                      <p className="text-sm text-muted-foreground">Inference Time</p>
                      <p className="font-medium">{benchmarkResults.quantum.inferenceTime}ms</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">False Positives</p>
                      <p className="font-medium text-quantum-green">{benchmarkResults.quantum.falsePositives}%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Classical Model Results */}
              <Card className="glass">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Cpu className="h-5 w-5 text-muted-foreground" />
                    <span>Classical Model</span>
                  </CardTitle>
                  <CardDescription>Traditional machine learning baseline</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-muted-foreground">
                        {benchmarkResults.classical.accuracy}%
                      </div>
                      <p className="text-sm text-muted-foreground">Accuracy</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-muted-foreground">
                        {benchmarkResults.classical.precision}%
                      </div>
                      <p className="text-sm text-muted-foreground">Precision</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Recall</span>
                      <span className="font-medium">{benchmarkResults.classical.recall}%</span>
                    </div>
                    <Progress value={benchmarkResults.classical.recall} className="h-2" />
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm">F1-Score</span>
                      <span className="font-medium">{benchmarkResults.classical.f1Score}%</span>
                    </div>
                    <Progress value={benchmarkResults.classical.f1Score} className="h-2" />
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                    <div>
                      <p className="text-sm text-muted-foreground">Inference Time</p>
                      <p className="font-medium">{benchmarkResults.classical.inferenceTime}ms</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">False Positives</p>
                      <p className="font-medium text-destructive">{benchmarkResults.classical.falsePositives}%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Key Improvements */}
            <Card className="glass">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5 text-quantum-green" />
                  <span>Quantum Advantage</span>
                </CardTitle>
                <CardDescription>Key improvements over classical methods</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="text-center p-4 rounded-lg bg-gradient-primary/10">
                    <div className="text-2xl font-bold text-quantum-green mb-1">+27.5%</div>
                    <p className="text-sm text-muted-foreground">Accuracy Improvement</p>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-gradient-secondary/10">
                    <div className="text-2xl font-bold text-quantum-purple mb-1">-9.8%</div>
                    <p className="text-sm text-muted-foreground">Fewer False Positives</p>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-gradient-success/10">
                    <div className="text-2xl font-bold text-quantum-blue mb-1">+25.1%</div>
                    <p className="text-sm text-muted-foreground">Better F1-Score</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="datasets" className="space-y-6">
            <div className="grid gap-6">
              {testDatasets.map((dataset) => (
                <Card key={dataset.name} className="glass">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-semibold text-lg">{dataset.name}</h3>
                        <p className="text-sm text-muted-foreground">{dataset.size} • Fraud Rate: {dataset.fraudRate}</p>
                      </div>
                      <Badge variant="outline">Benchmark Dataset</Badge>
                    </div>
                    
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm">Quantum Model</span>
                          <span className="font-medium text-quantum-blue">{dataset.quantumAccuracy}%</span>
                        </div>
                        <Progress value={dataset.quantumAccuracy} className="h-2" />
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm">Classical Model</span>
                          <span className="font-medium">{dataset.classicalAccuracy}%</span>
                        </div>
                        <Progress value={dataset.classicalAccuracy} className="h-2" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analysis" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="glass">
                <CardHeader>
                  <CardTitle>Why Quantum Performs Better</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Target className="h-5 w-5 text-quantum-blue mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Enhanced Feature Space</p>
                      <p className="text-sm text-muted-foreground">Quantum algorithms can explore exponentially larger feature spaces, detecting subtle patterns invisible to classical methods.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <BarChart3 className="h-5 w-5 text-quantum-green mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Superior Pattern Recognition</p>
                      <p className="text-sm text-muted-foreground">Quantum interference and entanglement enable recognition of complex correlations in transaction data.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <Timer className="h-5 w-5 text-quantum-purple mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Adaptive Learning</p>
                      <p className="text-sm text-muted-foreground">Quantum variational circuits continuously adapt to new fraud patterns with minimal retraining.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass">
                <CardHeader>
                  <CardTitle>Business Impact</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 rounded-lg bg-card/50">
                    <h4 className="font-medium mb-2">Cost Reduction</h4>
                    <p className="text-sm text-muted-foreground">
                      80% reduction in false positives saves millions in manual review costs
                    </p>
                  </div>
                  
                  <div className="p-4 rounded-lg bg-card/50">
                    <h4 className="font-medium mb-2">Risk Mitigation</h4>
                    <p className="text-sm text-muted-foreground">
                      27% accuracy improvement prevents $2.3M additional fraud per year
                    </p>
                  </div>
                  
                  <div className="p-4 rounded-lg bg-card/50">
                    <h4 className="font-medium mb-2">Customer Experience</h4>
                    <p className="text-sm text-muted-foreground">
                      Fewer false declines improve customer satisfaction by 40%
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Comparison;