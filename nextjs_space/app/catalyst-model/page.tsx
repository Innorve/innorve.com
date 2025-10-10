
'use client';

import Header from '@/components/header';
import Footer from '@/components/footer';
import InteractiveTimeline from '@/components/interactive-timeline';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  CheckCircle, 
  ArrowRight, 
  Shield, 
  Zap, 
  Users, 
  Building2,
  Clock,
  Target,
  Award,
  FileText
} from 'lucide-react';

export default function CatalystModelPage() {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary to-secondary text-white overflow-hidden">
        <div className="absolute inset-0">
          <div className="relative w-full h-full">
            <Image
              src="https://cdn.abacus.ai/images/4d4a2b4f-d126-40a4-81b9-cce87a0e1e40.png"
              alt="AI Technology Background"
              fill
              className="object-cover opacity-20"
            />
          </div>
        </div>
        
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              How We De-Risk Your
              <span className="block text-accent">AI Investment</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              The Catalyst Model: A proven three-pillar approach that eliminates uncertainty 
              and accelerates your path to AI success.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/start-blueprint">
                <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
                  Start Your Blueprint
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button 
                onClick={() => alert('Overview PDF will be available soon. For detailed information, please contact us at hello@innorve.com.')}
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white/10"
              >
                Download Overview
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Why Traditional AI Consulting Fails
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Most AI projects fail not because of technology limitations, but because of poor planning, 
              unrealistic expectations, and lack of business alignment. The Catalyst Model solves these 
              fundamental problems through a structured, guaranteed approach.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">The Traditional Problem</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center mt-0.5">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">No Clear ROI Path</h4>
                    <p className="text-gray-600">Consultants promise results but rarely guarantee specific outcomes or business value.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center mt-0.5">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Endless Dependencies</h4>
                    <p className="text-gray-600">You never own the solution, creating permanent vendor lock-in and ongoing costs.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center mt-0.5">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Unrealistic Timelines</h4>
                    <p className="text-gray-600">6-18 month projects that inevitably run over schedule and budget with unclear deliverables.</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">The Innorve Solution</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-success/20 flex items-center justify-center mt-0.5">
                    <CheckCircle className="w-4 h-4 text-success" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Guaranteed 10X ROI</h4>
                    <p className="text-gray-600">Money-back guarantee if we don't identify at least 10X ROI opportunities in your Blueprint.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-success/20 flex items-center justify-center mt-0.5">
                    <CheckCircle className="w-4 h-4 text-success" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Complete Ownership</h4>
                    <p className="text-gray-600">Build-Here, Run-There model gives you source code, documentation, and full IP rights.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-success/20 flex items-center justify-center mt-0.5">
                    <CheckCircle className="w-4 h-4 text-success" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Rapid Time to Value</h4>
                    <p className="text-gray-600">4-6 weeks from Blueprint to measurable Wave 1 results, with clear delivery milestones.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Pillars Detail */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              The Three Pillars of Success
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Each pillar builds on the previous, creating a comprehensive framework 
              that eliminates risk and maximizes value delivery.
            </p>
          </div>

          <div className="space-y-20">
            {/* Pillar 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white">
                    <Users className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">AI Strategist Co-Pilot</h3>
                    <p className="text-primary font-medium">Foundation Phase</p>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  We don't just consult from the outside—we embed as your internal AI team. 
                  Our experts work directly with your stakeholders to understand your unique 
                  business processes, data landscape, and operational challenges.
                </p>

                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-900">What We Deliver:</h4>
                  <ul className="space-y-3">
                    <li className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
                      <span className="text-gray-700">Comprehensive process mapping and analysis</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
                      <span className="text-gray-700">Complete data landscape assessment</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
                      <span className="text-gray-700">Stakeholder alignment and requirement gathering</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
                      <span className="text-gray-700">Initial AI opportunity identification</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="relative">
                <div className="aspect-video bg-gradient-to-br from-primary to-secondary rounded-xl p-8 text-white">
                  <div className="h-full flex flex-col justify-between">
                    <div>
                      <h4 className="text-xl font-bold mb-4">Phase Duration</h4>
                      <div className="text-3xl font-bold">1 Week</div>
                    </div>
                    <div>
                      <div className="text-sm opacity-80">Key Outcome</div>
                      <div className="font-semibold">Deep Business Understanding</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="lg:order-2">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center text-white">
                    <Target className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Opportunity Blueprint</h3>
                    <p className="text-accent font-medium">Strategy & Planning Phase</p>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  The heart of our guarantee. We identify, prioritize, and design specific AI use cases 
                  with detailed ROI calculations. If we can't find at least 10X ROI opportunities, 
                  you get your money back—no questions asked.
                </p>

                <div className="bg-accent/10 border border-accent/20 rounded-lg p-6 mb-6">
                  <div className="flex items-center space-x-3 mb-3">
                    <Shield className="h-6 w-6 text-accent" />
                    <span className="font-semibold text-gray-900">Money-Back Guarantee</span>
                  </div>
                  <p className="text-gray-700 text-sm">
                    $20K fixed investment with guaranteed delivery in 2 weeks. 
                    Full refund if we don't identify 10X+ ROI opportunities.
                  </p>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-900">Blueprint Includes:</h4>
                  <ul className="space-y-3">
                    <li className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
                      <span className="text-gray-700">Prioritized use cases with ROI calculations</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
                      <span className="text-gray-700">Detailed technical architecture design</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
                      <span className="text-gray-700">Implementation roadmap and timeline</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
                      <span className="text-gray-700">Risk assessment and mitigation plan</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="lg:order-1 relative">
                <div className="aspect-video bg-gradient-to-br from-accent to-orange-500 rounded-xl p-8 text-white">
                  <div className="h-full flex flex-col justify-between">
                    <div>
                      <h4 className="text-xl font-bold mb-4">Investment & Timeline</h4>
                      <div className="text-3xl font-bold">$20K</div>
                      <div className="text-sm opacity-80">Fixed Price, 2 Weeks</div>
                    </div>
                    <div>
                      <div className="text-sm opacity-80">Guaranteed Outcome</div>
                      <div className="font-semibold">10X+ ROI Identification</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center text-white">
                    <Building2 className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Build-Here, Run-There</h3>
                    <p className="text-success font-medium">Execution & Ownership Phase</p>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Unlike traditional consulting, you own everything we build. Our Build-Here, 
                  Run-There model ensures complete IP transfer, source code delivery, and 
                  operational independence from day one of production.
                </p>

                <div className="bg-success/10 border border-success/20 rounded-lg p-6 mb-6">
                  <div className="flex items-center space-x-3 mb-3">
                    <Award className="h-6 w-6 text-success" />
                    <span className="font-semibold text-gray-900">Complete Ownership</span>
                  </div>
                  <p className="text-gray-700 text-sm">
                    You receive all source code, documentation, and intellectual property. 
                    No vendor lock-in, no ongoing license fees.
                  </p>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-900">What You Receive:</h4>
                  <ul className="space-y-3">
                    <li className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
                      <span className="text-gray-700">Complete source code and documentation</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
                      <span className="text-gray-700">Production-ready AI systems</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
                      <span className="text-gray-700">Knowledge transfer and team training</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
                      <span className="text-gray-700">Ongoing support transition plan</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="relative">
                <div className="aspect-video bg-gradient-to-br from-success to-green-600 rounded-xl p-8 text-white">
                  <div className="h-full flex flex-col justify-between">
                    <div>
                      <h4 className="text-xl font-bold mb-4">Wave 1 Delivery</h4>
                      <div className="text-3xl font-bold">4-6 Weeks</div>
                    </div>
                    <div>
                      <div className="text-sm opacity-80">Key Outcome</div>
                      <div className="font-semibold">Production AI Systems</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Timeline */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Your 8-Week Journey to AI Success
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Follow the detailed timeline from initial engagement to production deployment. 
              Click through each phase to see exactly what happens when.
            </p>
          </div>

          <InteractiveTimeline />
        </div>
      </section>

      {/* Sample Blueprint Preview */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Sample Blueprint Preview
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              See what a real Opportunity Blueprint looks like. This redacted sample 
              shows the depth and specificity of our analysis.
            </p>
          </div>

          <Card className="max-w-4xl mx-auto card-hover">
            <CardContent className="p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <div className="flex items-center space-x-3 mb-6">
                    <FileText className="h-8 w-8 text-primary" />
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Regional Bank - Loan Underwriting</h3>
                      <p className="text-gray-600">AI Opportunity Blueprint (Sample)</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="border-l-4 border-primary pl-4">
                      <h4 className="font-semibold text-gray-900">Problem Statement</h4>
                      <p className="text-gray-600">Manual loan underwriting process taking 5-7 days with 15% error rate causing $2.3M annual losses in missed opportunities and defaults.</p>
                    </div>

                    <div className="border-l-4 border-accent pl-4">
                      <h4 className="font-semibold text-gray-900">Proposed Solution</h4>
                      <p className="text-gray-600">AI-powered risk assessment system with automated decision engine, reducing processing time to 4 hours with 3% error rate.</p>
                    </div>

                    <div className="border-l-4 border-success pl-4">
                      <h4 className="font-semibold text-gray-900">Financial Impact</h4>
                      <p className="text-gray-600">$4.8M annual savings through faster processing, reduced errors, and improved approval rates.</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-primary text-white rounded-lg p-6">
                  <h4 className="text-lg font-bold mb-4">Blueprint Highlights</h4>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Implementation Cost:</span>
                      <span className="font-bold">$180K</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Annual Savings:</span>
                      <span className="font-bold">$4.8M</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Payback Period:</span>
                      <span className="font-bold">0.5 months</span>
                    </div>
                    <div className="flex justify-between items-center border-t border-white/30 pt-4">
                      <span>3-Year ROI:</span>
                      <span className="font-bold text-2xl">2,567%</span>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-white/30">
                    <p className="text-sm opacity-90 italic">
                      "This Blueprint gave us the confidence to move forward with AI. 
                      The ROI projections were conservative—we actually exceeded them by 40%."
                    </p>
                    <p className="text-xs mt-2 opacity-70">
                      — CTO, Regional Bank
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-primary text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Start Your Catalyst Journey?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Get your guaranteed ROI Blueprint in just 2 weeks. Fixed $20K investment 
            with money-back guarantee if we don't identify 10X+ ROI opportunities.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/start-blueprint">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100 px-8 py-4 text-lg">
                Start Your Blueprint Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/resources">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-4 text-lg">
                Explore Resources
              </Button>
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <Clock className="h-12 w-12 mx-auto mb-4 text-accent" />
              <div className="text-2xl font-bold mb-2">2 Weeks</div>
              <div className="opacity-80">Blueprint Delivery</div>
            </div>
            <div className="text-center">
              <Shield className="h-12 w-12 mx-auto mb-4 text-success" />
              <div className="text-2xl font-bold mb-2">Money Back</div>
              <div className="opacity-80">ROI Guarantee</div>
            </div>
            <div className="text-center">
              <Zap className="h-12 w-12 mx-auto mb-4 text-yellow-300" />
              <div className="text-2xl font-bold mb-2">4-6 Weeks</div>
              <div className="opacity-80">To Production</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
