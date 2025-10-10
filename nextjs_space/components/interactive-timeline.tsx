
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, Clock, ArrowRight, Zap } from 'lucide-react';

interface TimelinePhase {
  week: string;
  title: string;
  description: string;
  deliverables: string[];
  status: 'completed' | 'active' | 'upcoming';
  icon: any;
}

const phases: TimelinePhase[] = [
  {
    week: 'Week 0',
    title: 'AI Strategist Co-Pilot',
    description: 'We become your internal AI team, understanding your business deeply.',
    deliverables: [
      'Process mapping and analysis',
      'Data landscape assessment',
      'Stakeholder interviews',
      'Initial opportunity identification'
    ],
    status: 'completed',
    icon: Clock
  },
  {
    week: 'Weeks 1-2',
    title: 'Opportunity Blueprint',
    description: 'Guaranteed 10X ROI identification with detailed implementation roadmap.',
    deliverables: [
      'Prioritized use cases with ROI calculations',
      'Technical architecture design',
      'Implementation timeline',
      'Risk assessment and mitigation plan',
      'Money-back guarantee if <10X ROI'
    ],
    status: 'active',
    icon: Zap
  },
  {
    week: 'Weeks 3-8',
    title: 'Wave 1 Execution',
    description: 'Build-Here, Run-There model ensures you own everything.',
    deliverables: [
      'Complete source code and documentation',
      'Production-ready AI systems',
      'Knowledge transfer and training',
      'Ongoing support transition plan'
    ],
    status: 'upcoming',
    icon: CheckCircle
  }
];

export default function InteractiveTimeline() {
  const [selectedPhase, setSelectedPhase] = useState(1);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-gray-900">
          The Catalyst Model Journey
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          From strategy to production in 8 weeks. Click on each phase to explore the details.
        </p>
      </div>

      {/* Timeline Navigation */}
      <div className="relative">
        {/* Progress Line */}
        <div className="absolute top-12 left-0 right-0 h-1 bg-gray-200 rounded-full">
          <div 
            className="h-full bg-gradient-primary rounded-full transition-all duration-500"
            style={{ width: `${((selectedPhase + 1) / phases.length) * 100}%` }}
          />
        </div>

        {/* Phase Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
          {phases.map((phase, index) => {
            const Icon = phase.icon;
            const isSelected = index === selectedPhase;
            const isCompleted = index < selectedPhase;
            
            return (
              <button
                key={index}
                onClick={() => setSelectedPhase(index)}
                className={`text-center group ${isSelected ? 'scale-105' : 'hover:scale-102'} transition-transform duration-200`}
              >
                <div className={`relative mb-4 mx-auto w-24 h-24 rounded-full border-4 flex items-center justify-center transition-all duration-300 ${
                  isSelected 
                    ? 'border-primary bg-primary text-white shadow-lg shadow-primary/30' 
                    : isCompleted
                    ? 'border-success bg-success text-white'
                    : 'border-gray-300 bg-white text-gray-400 group-hover:border-primary group-hover:text-primary'
                }`}>
                  <Icon className="h-8 w-8" />
                  {isSelected && (
                    <div className="absolute -inset-2 border-2 border-primary/30 rounded-full animate-pulse-glow" />
                  )}
                </div>
                
                <h3 className={`text-lg font-semibold mb-2 ${
                  isSelected ? 'text-primary' : 'text-gray-700'
                }`}>
                  {phase.week}
                </h3>
                
                <p className="text-sm text-gray-600">
                  {phase.title}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Phase Details */}
      <Card className="card-hover">
        <CardContent className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    {(() => {
                      const Icon = phases[selectedPhase].icon;
                      return <Icon className="h-6 w-6 text-primary" />;
                    })()}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      {phases[selectedPhase].title}
                    </h3>
                    <p className="text-primary font-medium">
                      {phases[selectedPhase].week}
                    </p>
                  </div>
                </div>
                
                <p className="text-gray-600 text-lg leading-relaxed">
                  {phases[selectedPhase].description}
                </p>
              </div>

              {selectedPhase === 1 && (
                <div className="bg-gradient-primary text-white p-6 rounded-lg">
                  <div className="flex items-center space-x-3 mb-3">
                    <CheckCircle className="h-6 w-6" />
                    <span className="font-semibold text-lg">Money-Back Guarantee</span>
                  </div>
                  <p className="opacity-90">
                    If we don't identify at least 10X ROI in your Blueprint, 
                    we'll refund your entire investment. No questions asked.
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-gray-900">
                Key Deliverables
              </h4>
              <ul className="space-y-3">
                {phases[selectedPhase].deliverables.map((deliverable, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="p-1 bg-success/10 rounded-full mt-0.5">
                      <CheckCircle className="h-4 w-4 text-success" />
                    </div>
                    <span className="text-gray-700">{deliverable}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 p-4 bg-gray-50 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Investment</span>
                  <span className="text-2xl font-bold text-primary">
                    {selectedPhase === 1 ? '$20K' : 'Custom Quote'}
                  </span>
                </div>
                {selectedPhase === 1 && (
                  <p className="text-sm text-gray-500 mt-2">
                    Fixed price for 2-week Blueprint delivery
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={() => setSelectedPhase(Math.max(0, selectedPhase - 1))}
              disabled={selectedPhase === 0}
              className="flex items-center space-x-2 text-gray-500 hover:text-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ArrowRight className="h-4 w-4 rotate-180" />
              <span>Previous Phase</span>
            </button>

            <div className="text-center">
              <Link href="/start-blueprint">
                <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors">
                  Start This Phase
                </button>
              </Link>
            </div>

            <button
              onClick={() => setSelectedPhase(Math.min(phases.length - 1, selectedPhase + 1))}
              disabled={selectedPhase === phases.length - 1}
              className="flex items-center space-x-2 text-gray-500 hover:text-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>Next Phase</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
