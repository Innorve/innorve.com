
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, Circle, Brain, TrendingUp, AlertCircle } from 'lucide-react';

interface Question {
  id: number;
  question: string;
  options: { value: number; label: string }[];
}

interface AssessmentResult {
  score: number;
  maturityLevel: string;
  recommendations: string[];
}

const questions: Question[] = [
  {
    id: 1,
    question: "How would you describe your organization's current AI maturity?",
    options: [
      { value: 0, label: "No AI initiatives" },
      { value: 3, label: "Exploring AI possibilities" },
      { value: 7, label: "Pilot AI projects running" },
      { value: 10, label: "Production AI systems deployed" }
    ]
  },
  {
    id: 2,
    question: "What is your data readiness level?",
    options: [
      { value: 0, label: "Data is scattered and unstructured" },
      { value: 3, label: "Some data consolidation efforts" },
      { value: 7, label: "Well-organized data warehouse" },
      { value: 10, label: "Real-time data pipeline with governance" }
    ]
  },
  {
    id: 3,
    question: "How advanced is your technical infrastructure?",
    options: [
      { value: 0, label: "Legacy systems only" },
      { value: 3, label: "Some cloud migration" },
      { value: 7, label: "Hybrid cloud architecture" },
      { value: 10, label: "Cloud-native with ML platforms" }
    ]
  },
  {
    id: 4,
    question: "What is your team's AI/ML expertise level?",
    options: [
      { value: 0, label: "No dedicated AI talent" },
      { value: 3, label: "Basic understanding of AI concepts" },
      { value: 7, label: "Some data scientists/ML engineers" },
      { value: 10, label: "Strong AI/ML team with proven results" }
    ]
  },
  {
    id: 5,
    question: "How well-defined are your AI use cases?",
    options: [
      { value: 0, label: "Vague ideas about AI potential" },
      { value: 3, label: "Identified some problem areas" },
      { value: 7, label: "Prioritized use cases with business impact" },
      { value: 10, label: "Detailed ROI projections for multiple use cases" }
    ]
  },
  {
    id: 6,
    question: "What is your approach to AI governance and compliance?",
    options: [
      { value: 0, label: "No governance framework" },
      { value: 3, label: "Basic awareness of compliance needs" },
      { value: 7, label: "Draft AI governance policies" },
      { value: 10, label: "Comprehensive AI ethics and compliance program" }
    ]
  },
  {
    id: 7,
    question: "How do you currently measure process efficiency?",
    options: [
      { value: 0, label: "Manual tracking with spreadsheets" },
      { value: 3, label: "Basic KPI dashboards" },
      { value: 7, label: "Automated reporting systems" },
      { value: 10, label: "Real-time analytics with predictive insights" }
    ]
  },
  {
    id: 8,
    question: "What is your budget readiness for AI initiatives?",
    options: [
      { value: 0, label: "No dedicated AI budget" },
      { value: 3, label: "Limited experimental budget" },
      { value: 7, label: "Approved AI transformation budget" },
      { value: 10, label: "Multi-year AI investment commitment" }
    ]
  },
  {
    id: 9,
    question: "How does leadership view AI adoption?",
    options: [
      { value: 0, label: "Skeptical or unaware" },
      { value: 3, label: "Curious but cautious" },
      { value: 7, label: "Supportive with clear expectations" },
      { value: 10, label: "AI-first strategic vision" }
    ]
  },
  {
    id: 10,
    question: "What is your timeline for AI implementation?",
    options: [
      { value: 0, label: "No specific timeline" },
      { value: 3, label: "Exploring over next 12+ months" },
      { value: 7, label: "Implementation within 6-12 months" },
      { value: 10, label: "Urgent need for immediate results" }
    ]
  }
];

export default function AIAssessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [email, setEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const isComplete = currentQuestion >= questions.length;

  const handleAnswer = (questionId: number, value: number) => {
    const newAnswers = { ...answers, [questionId]: value };
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Calculate result
      const totalScore = Object.values(newAnswers).reduce((sum, score) => sum + score, 0);
      const percentage = Math.round((totalScore / 100) * 100);
      
      let maturityLevel = '';
      let recommendations: string[] = [];
      
      if (percentage < 25) {
        maturityLevel = 'Beginner';
        recommendations = [
          'Start with data organization and basic infrastructure setup',
          'Identify high-impact, low-risk AI use cases',
          'Build foundational AI literacy across teams',
          'Consider Innorve\'s Blueprint to accelerate your journey'
        ];
      } else if (percentage < 50) {
        maturityLevel = 'Developing';
        recommendations = [
          'Focus on pilot projects with clear ROI metrics',
          'Strengthen data governance and quality processes',
          'Invest in AI talent or partner with experts like Innorve',
          'Develop comprehensive AI strategy and roadmap'
        ];
      } else if (percentage < 75) {
        maturityLevel = 'Intermediate';
        recommendations = [
          'Scale successful pilots to production systems',
          'Implement advanced ML operations and monitoring',
          'Expand AI capabilities across multiple business units',
          'Leverage Innorve\'s expertise for complex implementations'
        ];
      } else {
        maturityLevel = 'Advanced';
        recommendations = [
          'Focus on cutting-edge AI innovations and competitive advantage',
          'Build centers of excellence for AI development',
          'Share learnings and best practices across the industry',
          'Partner with Innorve for next-generation AI solutions'
        ];
      }
      
      setResult({ score: percentage, maturityLevel, recommendations });
    }
  };

  const handleSubmit = async () => {
    if (!email?.trim()) return;
    
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/ai-assessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          companyName,
          score: result?.score,
          answers,
          recommendations: result?.recommendations,
          maturityLevel: result?.maturityLevel
        })
      });
      
      if (response.ok) {
        alert('Assessment saved! We\'ll send you detailed recommendations soon.');
      } else {
        throw new Error('Failed to save assessment');
      }
    } catch (error) {
      console.error('Error saving assessment:', error);
      alert('Error saving assessment. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const restartAssessment = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setResult(null);
    setEmail('');
    setCompanyName('');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="card-hover">
        <CardHeader>
          <div className="flex items-center justify-center mb-4">
            <Brain className="h-12 w-12 text-primary" />
          </div>
          <CardTitle className="text-center text-2xl">
            AI Readiness Assessment
          </CardTitle>
          <p className="text-center text-gray-600">
            Discover your organization's AI maturity level and get personalized recommendations
          </p>
        </CardHeader>
        
        <CardContent>
          {!isComplete && !result && (
            <div className="space-y-6">
              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Question {currentQuestion + 1} of {questions.length}</span>
                  <span>{Math.round(progress)}% complete</span>
                </div>
                <Progress value={progress} className="w-full" />
              </div>

              {/* Question */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  {questions[currentQuestion]?.question}
                </h3>
                
                <div className="space-y-3">
                  {questions[currentQuestion]?.options?.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleAnswer(questions[currentQuestion].id, option.value)}
                      className="w-full p-4 text-left border rounded-lg hover:border-primary hover:bg-blue-50 transition-colors duration-200"
                    >
                      <div className="flex items-center space-x-3">
                        <Circle className="h-4 w-4 text-gray-400" />
                        <span>{option.label}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {result && (
            <div className="space-y-6">
              {/* Score Display */}
              <div className="text-center space-y-4">
                <div className="relative inline-flex items-center justify-center w-24 h-24 mx-auto">
                  <Progress 
                    value={result.score} 
                    className="w-24 h-24 rotate-90"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary">{result.score}</span>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    AI Maturity Level: {result.maturityLevel}
                  </h3>
                  <p className="text-gray-600">
                    Your organization scored {result.score}/100
                  </p>
                </div>
              </div>

              {/* Recommendations */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2 text-success" />
                  Personalized Recommendations
                </h4>
                <ul className="space-y-3">
                  {result.recommendations.map((rec, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-success mt-0.5" />
                      <span className="text-gray-700">{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Call to Action */}
              <div className="bg-gradient-primary p-6 rounded-lg text-white text-center">
                <h4 className="text-lg font-semibold mb-2">
                  Ready to Accelerate Your AI Journey?
                </h4>
                <p className="mb-4 opacity-90">
                  Get a personalized AI Blueprint with guaranteed 10X ROI identification
                </p>
                <Button variant="secondary" className="bg-white text-primary hover:bg-gray-100">
                  Start Your Blueprint
                </Button>
              </div>

              {/* Email Capture */}
              <div className="space-y-4 bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 flex items-center">
                  <AlertCircle className="h-5 w-5 mr-2 text-accent" />
                  Get Detailed Report
                </h4>
                <div className="grid grid-cols-1 gap-3">
                  <Input
                    placeholder="Your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <Input
                    placeholder="Company name (optional)"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                  />
                </div>
                <div className="flex space-x-3">
                  <Button 
                    onClick={handleSubmit}
                    disabled={!email?.trim() || isSubmitting}
                    className="flex-1 btn-primary"
                  >
                    {isSubmitting ? 'Saving...' : 'Get Full Report'}
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={restartAssessment}
                    className="border-primary text-primary"
                  >
                    Retake
                  </Button>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
