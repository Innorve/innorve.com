
'use client';

import Header from '@/components/header';
import Footer from '@/components/footer';
import ROICalculator from '@/components/roi-calculator';
import AIAssessment from '@/components/ai-assessment';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Calculator, 
  Brain, 
  FileText, 
  BookOpen, 
  Download,
  ArrowRight,
  Star,
  Clock
} from 'lucide-react';

export default function ResourcesPage() {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-secondary text-white">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            AI Transformation Resources
          </h1>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Free tools and insights to help you understand your AI potential, 
            benchmark your readiness, and plan your transformation journey.
          </p>
        </div>
      </section>

      {/* Tools Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Interactive AI Tools
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Get immediate insights into your AI transformation potential 
              with our free interactive tools.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            <Card className="card-hover">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calculator className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">ROI Calculator</CardTitle>
                <p className="text-gray-600">
                  Calculate your potential savings and ROI with AI automation solutions
                </p>
              </CardHeader>
              <CardContent className="text-center">
                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 mr-1" />
                      <span>Real-time calculations</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 text-green-500 mr-1" />
                      <span>5 minutes</span>
                    </div>
                  </div>
                  <p className="text-gray-700">
                    Input your organization's parameters and see instant projections for 
                    annual savings, payback period, and 3-year ROI.
                  </p>
                </div>
                <a href="#calculator">
                  <Button className="btn-primary">
                    Use Calculator
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </a>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Brain className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="text-2xl">AI Readiness Assessment</CardTitle>
                <p className="text-gray-600">
                  Evaluate your organization's AI maturity and get personalized recommendations
                </p>
              </CardHeader>
              <CardContent className="text-center">
                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 mr-1" />
                      <span>10 questions</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 text-green-500 mr-1" />
                      <span>3 minutes</span>
                    </div>
                  </div>
                  <p className="text-gray-700">
                    Quick assessment of your data, infrastructure, and team readiness 
                    with instant scoring and next steps.
                  </p>
                </div>
                <a href="#assessment">
                  <Button variant="outline" className="border-accent text-accent hover:bg-accent hover:text-white">
                    Take Assessment
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </a>
              </CardContent>
            </Card>
          </div>

          {/* ROI Calculator Section */}
          <section id="calculator" className="mb-20">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Interactive ROI Calculator
              </h3>
              <p className="text-gray-600 max-w-2xl mx-auto">
                See your potential savings in real-time. Adjust the sliders to match 
                your organization's profile and get instant ROI projections.
              </p>
            </div>
            
            <ROICalculator />
          </section>
        </div>
      </section>

      {/* AI Assessment Section */}
      <section id="assessment" className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              AI Readiness Assessment
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover where you stand on the AI maturity spectrum and get 
              personalized recommendations for your next steps.
            </p>
          </div>
          
          <AIAssessment />
        </div>
      </section>

      {/* Knowledge Resources */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Knowledge Center
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Free resources to deepen your understanding of AI transformation 
              in financial services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="card-hover">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FileText className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  The AI ROI Blueprint Guide
                </h3>
                <p className="text-gray-600 mb-6">
                  Complete guide to calculating and maximizing ROI from AI investments 
                  in financial services. Includes templates and case studies.
                </p>
                <Button 
                  onClick={() => alert('PDF download will be available soon. For now, please contact us at hello@innorve.com for access.')}
                  variant="outline" 
                  className="border-primary text-primary hover:bg-primary hover:text-white"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download PDF
                </Button>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <BookOpen className="h-8 w-8 text-success" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  AI Readiness Checklist
                </h3>
                <p className="text-gray-600 mb-6">
                  Comprehensive checklist covering data, infrastructure, team, 
                  and governance requirements for successful AI implementation.
                </p>
                <Button 
                  onClick={() => alert('PDF download will be available soon. For now, please contact us at hello@innorve.com for access.')}
                  variant="outline" 
                  className="border-success text-success hover:bg-success hover:text-white"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download PDF
                </Button>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Star className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Industry Success Stories
                </h3>
                <p className="text-gray-600 mb-6">
                  Real case studies from banking, insurance, and fintech companies 
                  showing actual AI implementation results and lessons learned.
                </p>
                <Button 
                  onClick={() => alert('PDF download will be available soon. For now, please contact us at hello@innorve.com for access.')}
                  variant="outline" 
                  className="border-accent text-accent hover:bg-accent hover:text-white"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download PDF
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready for a Custom Analysis?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            While our free tools provide great insights, nothing beats a personalized 
            AI Blueprint tailored to your specific business challenges and opportunities.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/start-blueprint">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100 px-8 py-4 text-lg">
                Get Your Custom Blueprint
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/catalyst-model">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-4 text-lg">
                Learn About Our Process
              </Button>
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">$20K</div>
              <div className="opacity-80">Fixed Blueprint Investment</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">2 Weeks</div>
              <div className="opacity-80">Guaranteed Delivery</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">10X ROI</div>
              <div className="opacity-80">Or Money Back Guarantee</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
