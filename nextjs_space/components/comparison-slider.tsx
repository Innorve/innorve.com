
'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { X, Check, AlertTriangle, Zap, Shield, Clock } from 'lucide-react';

interface ComparisonData {
  traditional: {
    title: string;
    subtitle: string;
    features: { icon: any; text: string; negative?: boolean }[];
    color: string;
  };
  innorve: {
    title: string;
    subtitle: string;
    features: { icon: any; text: string; positive?: boolean }[];
    color: string;
  };
}

const comparisonData: ComparisonData = {
  traditional: {
    title: "Traditional Consulting",
    subtitle: "The Old Way",
    features: [
      { icon: X, text: "No ROI guarantee", negative: true },
      { icon: X, text: "Vendor lock-in forever", negative: true },
      { icon: AlertTriangle, text: "6-18 month delivery", negative: true },
      { icon: X, text: "Ongoing licensing fees", negative: true },
      { icon: X, text: "Data leaves your control", negative: true },
      { icon: X, text: "Limited customization", negative: true }
    ],
    color: "#ef4444"
  },
  innorve: {
    title: "The Innorve Way",
    subtitle: "Own Your Intelligence",
    features: [
      { icon: Check, text: "Guaranteed 10X ROI or money back", positive: true },
      { icon: Shield, text: "Complete ownership - you own it", positive: true },
      { icon: Zap, text: "4-6 weeks to Wave 1 delivery", positive: true },
      { icon: Check, text: "No ongoing fees or licenses", positive: true },
      { icon: Shield, text: "Data never leaves your tenant", positive: true },
      { icon: Check, text: "Full source code & documentation", positive: true }
    ],
    color: "#00D9FF"
  }
};

export default function ComparisonSlider() {
  const [position, setPosition] = useState([50]);
  const currentPosition = position[0];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-gray-900">
          The Difference Is Clear
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Drag the slider to compare traditional consulting approaches vs. The Innorve Way
        </p>
      </div>

      {/* Slider Control */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-gray-700">Traditional</span>
          <span className="text-sm font-medium text-gray-700">Innorve</span>
        </div>
        <Slider
          value={position}
          onValueChange={setPosition}
          max={100}
          min={0}
          step={1}
          className="w-full"
        />
      </div>

      {/* Comparison Cards */}
      <div className="relative overflow-hidden rounded-xl border border-gray-200">
        <div className="grid grid-cols-2 min-h-[600px]">
          {/* Traditional Side */}
          <Card 
            className={`rounded-none border-0 transition-all duration-300 ${
              currentPosition < 50 ? 'scale-105 z-10' : 'scale-100'
            }`}
            style={{
              transform: `translateX(${Math.max(0, (50 - currentPosition) * 2)}%)`,
              opacity: currentPosition > 90 ? 0.3 : 1
            }}
          >
            <CardContent className="p-8 h-full flex flex-col">
              <div className="text-center mb-8">
                <div 
                  className="inline-block px-4 py-2 rounded-full text-white font-semibold mb-2"
                  style={{ backgroundColor: comparisonData.traditional.color }}
                >
                  {comparisonData.traditional.subtitle}
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  {comparisonData.traditional.title}
                </h3>
              </div>
              
              <div className="space-y-4 flex-1">
                {comparisonData.traditional.features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div 
                      key={index} 
                      className="flex items-center space-x-3"
                      style={{ 
                        opacity: currentPosition > 10 + (index * 10) ? 0.3 : 1,
                        transition: 'opacity 0.3s ease'
                      }}
                    >
                      <Icon 
                        className="h-5 w-5" 
                        style={{ color: comparisonData.traditional.color }}
                      />
                      <span className="text-gray-700">{feature.text}</span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Innorve Side */}
          <Card 
            className={`rounded-none border-0 transition-all duration-300 ${
              currentPosition > 50 ? 'scale-105 z-10' : 'scale-100'
            }`}
            style={{
              transform: `translateX(${Math.min(0, (50 - currentPosition) * 2)}%)`,
              opacity: currentPosition < 10 ? 0.3 : 1
            }}
          >
            <CardContent className="p-8 h-full flex flex-col bg-gradient-to-br from-blue-50 to-cyan-50">
              <div className="text-center mb-8">
                <div 
                  className="inline-block px-4 py-2 rounded-full text-white font-semibold mb-2"
                  style={{ backgroundColor: comparisonData.innorve.color }}
                >
                  {comparisonData.innorve.subtitle}
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  {comparisonData.innorve.title}
                </h3>
              </div>
              
              <div className="space-y-4 flex-1">
                {comparisonData.innorve.features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div 
                      key={index} 
                      className="flex items-center space-x-3"
                      style={{ 
                        opacity: currentPosition < 90 - (index * 10) ? 0.3 : 1,
                        transition: 'opacity 0.3s ease'
                      }}
                    >
                      <Icon 
                        className="h-5 w-5" 
                        style={{ color: comparisonData.innorve.color }}
                      />
                      <span className="text-gray-700 font-medium">{feature.text}</span>
                    </div>
                  );
                })}
              </div>

              {currentPosition > 70 && (
                <div 
                  className="mt-6 text-center animate-in fade-in duration-500"
                  style={{ animationDelay: '200ms' }}
                >
                  <div className="bg-gradient-primary text-white p-4 rounded-lg">
                    <p className="font-semibold mb-2">Ready to Own Your Intelligence?</p>
                    <p className="text-sm opacity-90">
                      Get your guaranteed ROI Blueprint in just 2 weeks
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Center Divider */}
        <div 
          className="absolute top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-secondary z-20"
          style={{ left: `${currentPosition}%`, transform: 'translateX(-50%)' }}
        >
          <div 
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white border-4 shadow-lg cursor-grab active:cursor-grabbing"
            style={{ borderColor: currentPosition < 50 ? comparisonData.traditional.color : comparisonData.innorve.color }}
          >
            <div className="w-full h-full flex items-center justify-center">
              <div 
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: currentPosition < 50 ? comparisonData.traditional.color : comparisonData.innorve.color }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Stats */}
      <div className="grid grid-cols-2 gap-8 text-center">
        <div 
          className="space-y-2"
          style={{ opacity: currentPosition > 50 ? 0.5 : 1 }}
        >
          <div className="text-3xl font-bold" style={{ color: comparisonData.traditional.color }}>
            6-18 months
          </div>
          <div className="text-gray-600">Typical delivery time</div>
        </div>
        <div 
          className="space-y-2"
          style={{ opacity: currentPosition < 50 ? 0.5 : 1 }}
        >
          <div className="text-3xl font-bold" style={{ color: comparisonData.innorve.color }}>
            4-6 weeks
          </div>
          <div className="text-gray-600">Wave 1 delivery</div>
        </div>
      </div>
    </div>
  );
}
