import { useState } from "react";
import { Shirt, Brain, BarChart3, Smartphone, Check, Info, WandSparkles, RefreshCw, Share2 } from "lucide-react";
import SizePredictorForm from "@/components/size-predictor-form";
import PredictionResults from "@/components/prediction-results";
import { type PredictionResponse } from "@shared/schema";

export default function Home() {
  const [prediction, setPrediction] = useState<PredictionResponse | null>(null);
  const [showResults, setShowResults] = useState(false);

  const handlePrediction = (result: PredictionResponse) => {
    setPrediction(result);
    setShowResults(true);
    
    // Scroll to results
    setTimeout(() => {
      document.getElementById('results')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }, 100);
  };

  const handleReset = () => {
    setPrediction(null);
    setShowResults(false);
    
    // Scroll back to form
    document.getElementById('predictor')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-inter">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-brand-blue rounded-lg flex items-center justify-center">
                <Shirt className="text-white w-4 h-4" />
              </div>
              <h1 className="text-xl font-semibold text-slate-900">SizePredict AI</h1>
            </div>
            <nav className="hidden md:flex space-x-6">
              <a href="#features" className="text-slate-600 hover:text-brand-blue transition-colors">Features</a>
              <a href="#how-it-works" className="text-slate-600 hover:text-brand-blue transition-colors">How It Works</a>
              <a href="#about" className="text-slate-600 hover:text-brand-blue transition-colors">About</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-brand-blue to-blue-600 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Find Your Perfect
              <span className="text-blue-200"> T-Shirt Size</span>
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 mb-8 leading-relaxed">
              Advanced AI-powered sizing that considers your unique body metrics and lifestyle factors for the most accurate size prediction.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#predictor" className="bg-white text-brand-blue px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors inline-flex items-center justify-center">
                <WandSparkles className="mr-2 w-4 h-4" />
                Start Size Prediction
              </a>
              <a href="#how-it-works" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-brand-blue transition-colors inline-flex items-center justify-center">
                <Info className="mr-2 w-4 h-4" />
                Learn How It Works
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Why Choose Our AI Predictor?</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">Our advanced machine learning model considers multiple factors to give you the most accurate sizing recommendation.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-brand-emerald rounded-lg flex items-center justify-center mb-6">
                <Brain className="text-white w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">AI-Powered Accuracy</h3>
              <p className="text-slate-600">Advanced neural network trained on comprehensive body measurement data for precise size predictions.</p>
            </div>
            
            <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-brand-amber rounded-lg flex items-center justify-center mb-6">
                <BarChart3 className="text-white w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">Multi-Factor Analysis</h3>
              <p className="text-slate-600">Considers height, weight, age, activity level, and lifestyle factors for holistic sizing.</p>
            </div>
            
            <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-6">
                <Smartphone className="text-white w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">Mobile Optimized</h3>
              <p className="text-slate-600">Responsive design works perfectly on all devices for sizing on-the-go.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Size Predictor Form */}
      <section id="predictor" className="py-16 lg:py-24 bg-white">
        <SizePredictorForm onPrediction={handlePrediction} />
      </section>

      {/* Results Display */}
      {showResults && prediction && (
        <section id="results" className="py-16 bg-slate-50">
          <PredictionResults 
            prediction={prediction} 
            onReset={handleReset}
          />
        </section>
      )}

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">How Our AI Sizing Works</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">Our machine learning model analyzes multiple data points to provide the most accurate size recommendation.</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Process Steps */}
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-brand-blue rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white font-bold text-sm">1</span>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-slate-900 mb-2">Data Collection</h4>
                  <p className="text-slate-600">We collect your height, weight, and optional lifestyle factors like age, activity level, and caloric intake.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-brand-emerald rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white font-bold text-sm">2</span>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-slate-900 mb-2">Data Preprocessing</h4>
                  <p className="text-slate-600">Our system handles missing values by using calculated averages and performs outlier detection for data quality.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-brand-amber rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white font-bold text-sm">3</span>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-slate-900 mb-2">ML Analysis</h4>
                  <p className="text-slate-600">Our neural network model, trained on comprehensive sizing data, analyzes your unique combination of factors.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white font-bold text-sm">4</span>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-slate-900 mb-2">Size Prediction</h4>
                  <p className="text-slate-600">Receive your recommended size with confidence scores and alternative size probabilities.</p>
                </div>
              </div>
            </div>

            {/* Visual Representation */}
            <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-8">
              <div className="text-center">
                <h4 className="text-lg font-semibold text-slate-900 mb-6">ML Model Features</h4>
                <div className="space-y-4">
                  {[
                    { icon: "📏", label: "Height (cm)", progress: 95, color: "bg-brand-blue" },
                    { icon: "⚖️", label: "Weight (kg)", progress: 90, color: "bg-brand-emerald" },
                    { icon: "🎂", label: "Age", progress: 70, color: "bg-brand-amber" },
                    { icon: "🍽️", label: "Calories", progress: 60, color: "bg-purple-500" },
                    { icon: "🚶", label: "Daily Steps", progress: 65, color: "bg-pink-500" },
                  ].map((feature, index) => (
                    <div key={index} className="bg-white rounded-lg p-4 shadow-sm border border-slate-200">
                      <div className="flex items-center space-x-3">
                        <span className="text-lg">{feature.icon}</span>
                        <span className="font-medium">{feature.label}</span>
                        <div className="flex-1 bg-slate-100 rounded-full h-2">
                          <div className={`${feature.color} h-2 rounded-full`} style={{ width: `${feature.progress}%` }}></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 text-center">
                  <div className="inline-flex items-center space-x-2 text-slate-600">
                    <span className="text-sm font-medium">Neural Network Processing</span>
                  </div>
                </div>
                
                <div className="mt-4 bg-gradient-to-r from-brand-blue to-brand-emerald rounded-lg p-4 text-white">
                  <h5 className="font-semibold mb-2">Size Prediction</h5>
                  <div className="text-2xl font-bold">Medium (92%)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-brand-blue rounded-lg flex items-center justify-center">
                  <Shirt className="text-white w-4 h-4" />
                </div>
                <h3 className="text-xl font-semibold">SizePredict AI</h3>
              </div>
              <p className="text-slate-400 mb-4 max-w-md">Advanced AI-powered T-shirt sizing that considers your unique body metrics and lifestyle for the most accurate recommendations.</p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Size Predictor</a></li>
                <li><a href="#" className="hover:text-white transition-colors">How It Works</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Accuracy Stats</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API Access</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-400">
            <p>&copy; 2024 SizePredict AI. All rights reserved. | Powered by Advanced Machine Learning</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
