import { Check, RefreshCw, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { type PredictionResponse } from "@shared/schema";

interface PredictionResultsProps {
  prediction: PredictionResponse;
  onReset: () => void;
}

export default function PredictionResults({ prediction, onReset }: PredictionResultsProps) {
  const { toast } = useToast();

  const handleShare = async () => {
    const shareText = `My AI-predicted T-shirt size is ${prediction.predicted_size} with ${prediction.confidence.toFixed(1)}% confidence! Try SizePredict AI for accurate sizing.`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My T-Shirt Size Prediction',
          text: shareText,
          url: window.location.href,
        });
      } catch (error) {
        // Fallback to clipboard
        navigator.clipboard.writeText(shareText);
        toast({
          title: "Copied to clipboard!",
          description: "Share your results with friends.",
        });
      }
    } else {
      // Fallback to clipboard
      navigator.clipboard.writeText(shareText);
      toast({
        title: "Copied to clipboard!",
        description: "Share your results with friends.",
      });
    }
  };

  const getSizeIcon = (size: string) => {
    switch (size.toLowerCase()) {
      case 'small':
        return 'S';
      case 'medium':
        return 'M';
      case 'large':
        return 'L';
      default:
        return size.charAt(0).toUpperCase();
    }
  };

  const sizes = [
    { label: 'Small', key: 'small', percentage: prediction.breakdown.small },
    { label: 'Medium', key: 'medium', percentage: prediction.breakdown.medium },
    { label: 'Large', key: 'large', percentage: prediction.breakdown.large },
  ];

  const winningSize = sizes.find(size => size.label.toLowerCase() === prediction.predicted_size.toLowerCase());

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <Card className="shadow-lg">
        <CardContent className="p-8 lg:p-12">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-brand-emerald rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="text-white w-8 h-8" />
            </div>
            <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-2">Your Recommended Size</h3>
            <p className="text-slate-600">Based on your measurements and lifestyle factors</p>
          </div>

          {/* Size Result */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-32 h-32 bg-gradient-to-br from-brand-blue to-blue-600 rounded-2xl mb-4">
              <span className="text-4xl font-bold text-white">
                {getSizeIcon(prediction.predicted_size)}
              </span>
            </div>
            <h4 className="text-xl font-semibold text-slate-900 mb-2">{prediction.predicted_size}</h4>
            <div className="flex items-center justify-center space-x-2">
              <span className="text-sm text-slate-600">Confidence:</span>
              <div className="flex items-center space-x-2">
                <Progress 
                  value={prediction.confidence} 
                  className="w-24 h-2"
                />
                <span className="text-sm font-medium text-slate-700">
                  {prediction.confidence.toFixed(1)}%
                </span>
              </div>
            </div>
          </div>

          {/* Size Breakdown */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {sizes.map((size) => {
              const isWinning = size.label.toLowerCase() === prediction.predicted_size.toLowerCase();
              
              return (
                <div
                  key={size.key}
                  className={`text-center p-6 rounded-lg ${
                    isWinning
                      ? 'bg-brand-blue bg-opacity-10 border-2 border-brand-blue'
                      : 'bg-slate-50'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3 ${
                    isWinning
                      ? 'bg-brand-blue'
                      : size.label === 'Small'
                      ? 'bg-red-100'
                      : 'bg-gray-100'
                  }`}>
                    <span className={`font-bold ${
                      isWinning
                        ? 'text-white'
                        : size.label === 'Small'
                        ? 'text-red-600'
                        : 'text-gray-600'
                    }`}>
                      {getSizeIcon(size.label)}
                    </span>
                  </div>
                  <h5 className="font-semibold text-slate-900 mb-1">{size.label}</h5>
                  <p className={`text-sm ${
                    isWinning ? 'text-brand-blue font-medium' : 'text-slate-600'
                  }`}>
                    {size.percentage.toFixed(1)}% match
                  </p>
                </div>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={onReset}
              variant="outline"
              className="inline-flex items-center justify-center"
            >
              <RefreshCw className="mr-2 w-4 h-4" />
              Try Again
            </Button>
            <Button
              onClick={handleShare}
              className="bg-brand-blue text-white hover:bg-blue-600 inline-flex items-center justify-center"
            >
              <Share2 className="mr-2 w-4 h-4" />
              Share Result
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
