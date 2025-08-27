import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Shield, 
  TrendingUp, 
  Clock, 
  AlertTriangle, 
  Download,
  Zap,
  Eye,
  BarChart3,
  MapPin
} from "lucide-react";

const Dashboard = () => {
  const [selectedTab, setSelectedTab] = useState("overview");

  // Mock data
  const summary = {
    totalTransactions: 12847,
    anomaliesDetected: 23,
    confidenceScore: 98.7,
    timeSaved: "47 hours"
  };

  const recentAnomalies = [
    {
      id: "TXN-001",
      amount: 15420.50,
      location: "Lagos, Nigeria",
      merchantType: "Electronics",
      anomalyScore: 0.94,
      quantumScore: 0.97,
      classicalScore: 0.71,
      timestamp: "2 mins ago"
    },
    {
      id: "TXN-002", 
      amount: 8900.00,
      location: "Mumbai, India",
      merchantType: "Jewelry",
      anomalyScore: 0.89,
      quantumScore: 0.91,
      classicalScore: 0.68,
      timestamp: "5 mins ago"
    },
    {
      id: "TXN-003",
      amount: 3200.75,
      location: "São Paulo, Brazil", 
      merchantType: "Online Gaming",
      anomalyScore: 0.85,
      quantumScore: 0.88,
      classicalScore: 0.62,
      timestamp: "12 mins ago"
    }
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Fraud Detection Dashboard</h1>
            <p className="text-muted-foreground">
              Real-time quantum-enhanced anomaly detection results
            </p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Export Report
            </Button>
            <Button variant="professional" size="sm">
              <Eye className="mr-2 h-4 w-4" />
              Live Monitor
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="card-professional hover-lift">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Transactions</p>
                  <p className="text-2xl font-bold">{summary.totalTransactions.toLocaleString()}</p>
                </div>
                <BarChart3 className="h-8 w-8 text-quantum-blue" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass hover-lift">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Anomalies Detected</p>
                  <p className="text-2xl font-bold text-destructive">{summary.anomaliesDetected}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-destructive quantum-pulse" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass hover-lift">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Confidence Score</p>
                  <p className="text-2xl font-bold text-quantum-green">{summary.confidenceScore}%</p>
                </div>
                <Shield className="h-8 w-8 text-quantum-green" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass hover-lift">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Time Saved</p>
                  <p className="text-2xl font-bold text-quantum-purple">{summary.timeSaved}</p>
                </div>
                <Clock className="h-8 w-8 text-quantum-purple" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="anomalies">Anomalies</TabsTrigger>
            <TabsTrigger value="comparison">Q vs Classical</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Quantum Confidence Meter */}
              <Card className="glass">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Zap className="h-5 w-5 text-primary" />
                    <span>Quantum Confidence</span>
                  </CardTitle>
                  <CardDescription>
                    Real-time quantum kernel divergence score
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-foreground">98.7%</div>
                      <p className="text-sm text-muted-foreground">Current Confidence</p>
                    </div>
                    <Progress value={98.7} className="w-full" />
                    <div className="text-xs text-muted-foreground">
                      Quantum enhancement: +27% accuracy vs classical
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Location Heat Map Preview */}
              <Card className="glass lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <MapPin className="h-5 w-5" />
                    <span>Geographic Anomalies</span>
                  </CardTitle>
                  <CardDescription>
                    Heat map of detected fraud by location
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-48 rounded-lg bg-gradient-to-br from-card/20 to-muted/20 flex items-center justify-center">
                    <div className="text-center space-y-2">
                      <MapPin className="h-12 w-12 text-muted-foreground mx-auto" />
                      <p className="text-muted-foreground">Interactive map visualization</p>
                      <p className="text-xs text-muted-foreground">23 anomalies across 12 countries</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="anomalies" className="space-y-6">
            <Card className="glass">
              <CardHeader>
                <CardTitle>Recent Anomalies</CardTitle>
                <CardDescription>
                  Latest transactions flagged by the quantum detection system
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentAnomalies.map((anomaly) => (
                    <div key={anomaly.id} className="rounded-lg border p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <Badge variant="destructive">{anomaly.id}</Badge>
                          <span className="font-medium">${anomaly.amount.toLocaleString()}</span>
                          <span className="text-sm text-muted-foreground">{anomaly.location}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">{anomaly.timestamp}</span>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Merchant Type</p>
                          <p className="font-medium">{anomaly.merchantType}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Quantum Score</p>
                          <p className="font-medium text-quantum-blue">{(anomaly.quantumScore * 100).toFixed(1)}%</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Classical Score</p>
                          <p className="font-medium text-muted-foreground">{(anomaly.classicalScore * 100).toFixed(1)}%</p>
                        </div>
                      </div>
                      
                      <Progress 
                        value={anomaly.anomalyScore * 100} 
                        className="w-full"
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="comparison" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="glass">
                <CardHeader>
                  <CardTitle>Quantum Model</CardTitle>
                  <CardDescription>Quantum-enhanced detection metrics</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Accuracy</span>
                      <span className="font-medium text-quantum-blue">98.7%</span>
                    </div>
                    <Progress value={98.7} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Precision</span>
                      <span className="font-medium text-quantum-green">96.4%</span>
                    </div>
                    <Progress value={96.4} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Recall</span>
                      <span className="font-medium text-quantum-purple">94.8%</span>
                    </div>
                    <Progress value={94.8} />
                  </div>
                </CardContent>
              </Card>

              <Card className="glass">
                <CardHeader>
                  <CardTitle>Classical Model</CardTitle>
                  <CardDescription>Traditional ML detection metrics</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Accuracy</span>
                      <span className="font-medium">71.2%</span>
                    </div>
                    <Progress value={71.2} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Precision</span>
                      <span className="font-medium">68.9%</span>
                    </div>
                    <Progress value={68.9} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Recall</span>
                      <span className="font-medium">72.1%</span>
                    </div>
                    <Progress value={72.1} />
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

export default Dashboard;