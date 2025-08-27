import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Clock, 
  Search, 
  Download, 
  Eye,
  BarChart3,
  FileText,
  Calendar,
  Filter
} from "lucide-react";

const History = () => {
  const [searchTerm, setSearchTerm] = useState("");

  // Mock history data
  const analysisHistory = [
    {
      id: "analysis-001",
      name: "Q4 Credit Card Transactions",
      date: "2024-01-15",
      time: "14:30",
      transactions: 45678,
      anomalies: 89,
      accuracy: 98.2,
      status: "completed",
      model: "quantum"
    },
    {
      id: "analysis-002", 
      name: "Holiday Season E-commerce",
      date: "2024-01-12",
      time: "09:15",
      transactions: 123456,
      anomalies: 234,
      accuracy: 97.8,
      status: "completed",
      model: "quantum"
    },
    {
      id: "analysis-003",
      name: "Bank Transfer Validation",
      date: "2024-01-10",
      time: "16:45",
      transactions: 78901,
      anomalies: 34,
      accuracy: 99.1,
      status: "completed",
      model: "quantum"
    },
    {
      id: "analysis-004",
      name: "Mobile Payment Analysis",
      date: "2024-01-08",
      time: "11:20",
      transactions: 34567,
      anomalies: 67,
      accuracy: 98.5,
      status: "completed", 
      model: "classical"
    },
    {
      id: "analysis-005",
      name: "International Wire Transfers",
      date: "2024-01-05",
      time: "13:10",
      transactions: 12345,
      anomalies: 45,
      accuracy: 97.3,
      status: "archived",
      model: "quantum"
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge variant="secondary" className="text-quantum-green">Completed</Badge>;
      case "archived":
        return <Badge variant="outline">Archived</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getModelBadge = (model: string) => {
    return model === "quantum" 
      ? <Badge variant="default" className="bg-gradient-primary">Quantum</Badge>
      : <Badge variant="secondary">Classical</Badge>;
  };

  const filteredHistory = analysisHistory.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
          <div>
            <h1 className="text-3xl font-bold tracking-tight flex items-center space-x-2">
              <Clock className="h-8 w-8 text-primary" />
              <span>Analysis History</span>
            </h1>
            <p className="text-muted-foreground">
              View and manage your past fraud detection analyses
            </p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Export All
            </Button>
          </div>
        </div>

        {/* Search and Stats */}
        <div className="mb-8 grid gap-6 lg:grid-cols-4">
          {/* Search */}
          <Card className="glass lg:col-span-2">
            <CardContent className="p-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search analysis history..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card className="glass">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">{analysisHistory.length}</div>
              <p className="text-sm text-muted-foreground">Total Analyses</p>
            </CardContent>
          </Card>

          <Card className="glass">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-quantum-green">98.4%</div>
              <p className="text-sm text-muted-foreground">Avg Accuracy</p>
            </CardContent>
          </Card>
        </div>

        {/* History List */}
        <div className="space-y-4">
          {filteredHistory.map((analysis) => (
            <Card key={analysis.id} className="glass hover-lift">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-semibold text-lg">{analysis.name}</h3>
                      {getStatusBadge(analysis.status)}
                      {getModelBadge(analysis.model)}
                    </div>
                    
                    <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{analysis.date} at {analysis.time}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <FileText className="h-4 w-4" />
                        <span>{analysis.transactions.toLocaleString()} transactions</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <BarChart3 className="h-4 w-4" />
                        <span>{analysis.anomalies} anomalies detected</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className="text-2xl font-bold text-quantum-green">
                        {analysis.accuracy}%
                      </div>
                      <p className="text-xs text-muted-foreground">Accuracy</p>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Expandable Details */}
                <div className="mt-4 pt-4 border-t border-border/50">
                  <div className="grid gap-4 md:grid-cols-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Analysis ID</p>
                      <p className="font-mono">{analysis.id}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Detection Rate</p>
                      <p className="font-medium">{((analysis.anomalies / analysis.transactions) * 100).toFixed(3)}%</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Processing Time</p>
                      <p className="font-medium">2.3 seconds</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">File Size</p>
                      <p className="font-medium">{(analysis.transactions * 0.0001).toFixed(1)} MB</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredHistory.length === 0 && (
          <Card className="glass">
            <CardContent className="p-12 text-center">
              <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No analyses found</h3>
              <p className="text-muted-foreground mb-6">
                {searchTerm ? "No results match your search criteria" : "You haven't run any analyses yet"}
              </p>
              <Button variant="professional">
                Start New Analysis
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Pagination could go here */}
        {filteredHistory.length > 0 && (
          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">
              Showing {filteredHistory.length} of {analysisHistory.length} analyses
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default History;