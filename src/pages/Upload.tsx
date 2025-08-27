import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Upload as UploadIcon, 
  FileText, 
  CheckCircle, 
  AlertCircle,
  Zap,
  Database,
  ArrowRight
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Upload = () => {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [preview, setPreview] = useState<string[][] | null>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.type === "text/csv" || selectedFile.name.endsWith(".csv")) {
        setFile(selectedFile);
        
        // Read file for preview
        const reader = new FileReader();
        reader.onload = (e) => {
          const text = e.target?.result as string;
          const lines = text.split("\n").slice(0, 6); // Preview first 6 rows
          const data = lines.map(line => line.split(","));
          setPreview(data);
        };
        reader.readAsText(selectedFile);
      } else {
        toast({
          title: "Invalid file type",
          description: "Please upload a CSV file.",
          variant: "destructive"
        });
      }
    }
  }, [toast]);

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    // Simulate API call
    setTimeout(() => {
      setUploading(false);
      toast({
        title: "Upload successful!",
        description: "Your data has been uploaded and is ready for analysis.",
      });
      navigate("/dashboard");
    }, 2500);
  };

  const expectedColumns = [
    "transaction_id", "amount", "timestamp", "location", 
    "merchant_type", "card_id", "user_id"
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 mb-4">
            <Database className="h-8 w-8 text-primary quantum-pulse" />
            <h1 className="text-3xl font-bold">Upload Transaction Data</h1>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Upload your CSV file containing transaction data to analyze with our quantum-enhanced fraud detection system.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Upload Section */}
          <Card className="card-professional">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <UploadIcon className="h-5 w-5" />
                <span>Upload CSV File</span>
              </CardTitle>
              <CardDescription>
                Select a CSV file containing your transaction data
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="file-upload">Choose File</Label>
                <Input
                  id="file-upload"
                  type="file"
                  accept=".csv"
                  onChange={handleFileChange}
                  className="file:bg-primary file:text-primary-foreground file:border-0 file:rounded-md"
                />
              </div>

              {file && (
                <div className="space-y-4">
                  <div className="flex items-center space-x-2 p-3 rounded-lg bg-card/50">
                    <FileText className="h-5 w-5 text-primary" />
                    <div className="flex-1">
                      <p className="font-medium">{file.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                    <CheckCircle className="h-5 w-5 text-quantum-green" />
                  </div>

                  {uploading && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Uploading...</span>
                        <span>{uploadProgress}%</span>
                      </div>
                      <Progress value={uploadProgress} className="w-full" />
                    </div>
                  )}

                  <Button
                    onClick={handleUpload}
                    disabled={uploading}
                    variant="professional"
                    className="w-full"
                  >
                    {uploading ? (
                      <Zap className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <ArrowRight className="mr-2 h-4 w-4" />
                    )}
                    {uploading ? "Processing..." : "Analyze with Quantum AI"}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Expected Format Section */}
          <Card className="glass">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertCircle className="h-5 w-5" />
                <span>Expected Format</span>
              </CardTitle>
              <CardDescription>
                Your CSV should contain these columns
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid gap-2">
                  {expectedColumns.map((column) => (
                    <Badge key={column} variant="secondary" className="justify-start">
                      {column}
                    </Badge>
                  ))}
                </div>
                
                <div className="p-3 rounded-lg bg-muted/20">
                  <p className="text-sm text-muted-foreground">
                    <strong>Example:</strong> transaction_id, amount, timestamp, location, merchant_type, card_id, user_id
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Preview Section */}
        {preview && (
          <Card className="glass mt-8">
            <CardHeader>
              <CardTitle>Data Preview</CardTitle>
              <CardDescription>First few rows of your uploaded file</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <tbody>
                    {preview.map((row, index) => (
                      <tr key={index} className={index === 0 ? "font-medium border-b" : ""}>
                        {row.map((cell, cellIndex) => (
                          <td key={cellIndex} className="px-2 py-1 border-r last:border-r-0">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Upload;