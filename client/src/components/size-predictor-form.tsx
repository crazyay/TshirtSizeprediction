import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Asterisk, Plus, ChevronDown, ChevronUp, Ruler, Weight, Info, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import LoadingSpinner from "@/components/ui/loading-spinner";
import { apiRequest } from "@/lib/queryClient";
import { predictionRequestSchema, type PredictionRequest, type PredictionResponse } from "@shared/schema";

interface SizePredictorFormProps {
  onPrediction: (result: PredictionResponse) => void;
}

export default function SizePredictorForm({ onPrediction }: SizePredictorFormProps) {
  const [showOptional, setShowOptional] = useState(false);
  const { toast } = useToast();

  const form = useForm<PredictionRequest>({
    resolver: zodResolver(predictionRequestSchema),
    defaultValues: {
      height: undefined,
      weight: undefined,
      age: undefined,
      daily_calorie_intake: undefined,
      steps_per_day: undefined,
    },
  });

  const predictMutation = useMutation({
    mutationFn: async (data: PredictionRequest) => {
      const response = await apiRequest("POST", "/api/predict-size", data);
      return response.json() as Promise<PredictionResponse>;
    },
    onSuccess: (result) => {
      toast({
        title: "Prediction Complete!",
        description: `Your recommended size is ${result.predicted_size} with ${result.confidence.toFixed(1)}% confidence.`,
      });
      onPrediction(result);
    },
    onError: (error: any) => {
      toast({
        title: "Prediction Failed",
        description: error.message || "Unable to predict size. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: PredictionRequest) => {
    predictMutation.mutate(data);
  };

  const toggleOptional = () => {
    setShowOptional(!showOptional);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Get Your Size Prediction</h2>
        <p className="text-xl text-slate-600">Enter your measurements and lifestyle information for an accurate size recommendation.</p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          {/* Required Fields Section */}
          <div className="bg-slate-50 rounded-xl p-6 lg:p-8 border-l-4 border-brand-blue">
            <div className="flex items-center mb-6">
              <Asterisk className="text-red-500 w-4 h-4 mr-2" />
              <h3 className="text-xl font-semibold text-slate-900">Required Measurements</h3>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {/* Height Input */}
              <FormField
                control={form.control}
                name="height"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center">
                      Height (cm) <span className="text-red-500 ml-1">*</span>
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type="number"
                          placeholder="e.g., 175.5"
                          step="0.1"
                          min="120"
                          max="220"
                          {...field}
                          onChange={(e) => field.onChange(e.target.value ? parseFloat(e.target.value) : undefined)}
                          className="pl-4 pr-10"
                        />
                        <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                          <Ruler className="w-4 h-4 text-slate-400" />
                        </div>
                      </div>
                    </FormControl>
                    <FormDescription>Enter your height in centimeters</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Weight Input */}
              <FormField
                control={form.control}
                name="weight"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center">
                      Weight (kg) <span className="text-red-500 ml-1">*</span>
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type="number"
                          placeholder="e.g., 70.5"
                          step="0.1"
                          min="30"
                          max="200"
                          {...field}
                          onChange={(e) => field.onChange(e.target.value ? parseFloat(e.target.value) : undefined)}
                          className="pl-4 pr-10"
                        />
                        <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                          <Weight className="w-4 h-4 text-slate-400" />
                        </div>
                      </div>
                    </FormControl>
                    <FormDescription>Enter your weight in kilograms</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>

          {/* Optional Fields Section */}
          <div className="bg-blue-50 rounded-xl p-6 lg:p-8 border-l-4 border-brand-amber">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <Plus className="text-brand-amber w-4 h-4 mr-2" />
                <h3 className="text-xl font-semibold text-slate-900">Optional Lifestyle Factors</h3>
              </div>
              <Button
                type="button"
                variant="ghost"
                onClick={toggleOptional}
                className="text-brand-blue hover:text-blue-700 font-medium"
              >
                <span>{showOptional ? "Hide Advanced Options" : "Show Advanced Options"}</span>
                {showOptional ? (
                  <ChevronUp className="ml-1 w-4 h-4" />
                ) : (
                  <ChevronDown className="ml-1 w-4 h-4" />
                )}
              </Button>
            </div>
            
            {showOptional && (
              <div className="space-y-6">
                <p className="text-sm text-slate-600 mb-4">These optional fields help improve prediction accuracy by considering your lifestyle and body composition.</p>
                
                <div className="grid md:grid-cols-3 gap-6">
                  {/* Age Input */}
                  <FormField
                    control={form.control}
                    name="age"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center">
                          Age (years)
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Info className="w-4 h-4 text-slate-400 ml-1" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Age helps determine body composition factors</p>
                            </TooltipContent>
                          </Tooltip>
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            placeholder="e.g., 28"
                            min="13"
                            max="100"
                            {...field}
                            onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : undefined)}
                          />
                        </FormControl>
                        <FormDescription>Helps estimate body composition</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Daily Calorie Intake */}
                  <FormField
                    control={form.control}
                    name="daily_calorie_intake"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center">
                          Daily Calories
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Info className="w-4 h-4 text-slate-400 ml-1" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Average daily caloric intake</p>
                            </TooltipContent>
                          </Tooltip>
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            placeholder="e.g., 2200"
                            min="1000"
                            max="5000"
                            {...field}
                            onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : undefined)}
                          />
                        </FormControl>
                        <FormDescription>Average daily caloric intake</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Steps per Day */}
                  <FormField
                    control={form.control}
                    name="steps_per_day"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center">
                          Daily Steps
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Info className="w-4 h-4 text-slate-400 ml-1" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Average daily step count</p>
                            </TooltipContent>
                          </Tooltip>
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            placeholder="e.g., 8500"
                            min="1000"
                            max="30000"
                            {...field}
                            onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : undefined)}
                          />
                        </FormControl>
                        <FormDescription>Average daily step count</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <Button
              type="submit"
              disabled={predictMutation.isPending}
              className="bg-brand-blue text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-600 transition-colors min-w-48"
            >
              {predictMutation.isPending ? (
                <>
                  <LoadingSpinner className="mr-2" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Calculator className="mr-2 w-4 h-4" />
                  Predict My Size
                </>
              )}
            </Button>
          </div>

          {/* Loading State */}
          {predictMutation.isPending && (
            <div className="text-center py-8">
              <div className="inline-flex items-center space-x-3">
                <LoadingSpinner />
                <span className="text-slate-600">Analyzing your measurements...</span>
              </div>
            </div>
          )}
        </form>
      </Form>
    </div>
  );
}
