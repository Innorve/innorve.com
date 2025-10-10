
'use client';

import Header from '@/components/header';
import Footer from '@/components/footer';
import ROICalculator from '@/components/roi-calculator';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  CheckCircle, 
  ArrowRight, 
  Shield, 
  Zap, 
  Building2,
  TrendingUp,
  Clock,
  AlertCircle,
  Users,
  FileText,
  Star,
  DollarSign
} from 'lucide-react';

// Load industry content
import contentData from '@/data/innorve_content.json';

export default function BankingSolutionsPage() {
  const bankingCases = contentData.caseStudies?.filter((cs: any) => 
    cs.industry?.toLowerCase().includes('bank') || cs.industry?.toLowerCase().includes('financial')
  );

  const challenges = [
    "Manual fraud detection with high false positives",
    "Slow loan underwriting processes taking 5-7 days",
    "Compliance monitoring requiring extensive manual review",
    "Customer service bottlenecks with long wait times"
  ];

  const differentiators = [
    "Banking-Specific Expertise: Deep understanding of BSA, AML, and regulatory requirements",
    "Rapid Implementation: 4-6 weeks from Blueprint to production systems",
    "Complete Ownership: Full source code and IP transfer with no vendor dependencies"
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary to-secondary text-white overflow-hidden">
        <div className="absolute inset-0">
          <div className="relative w-full h-full">
            <Image
              src="https://images.adsttc.com/media/images/6100/334e/80bf/e201/641f/2e9a/newsletter/2-pro-np-reception-toward-niche.jpg"
              alt="Modern Banking Interior"
              fill
              className="object-cover opacity-20"
            />
          </div>
        </div>
        
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              AI Solutions for
              <span className="block text-accent">Banking & Credit Unions</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Transform your operations with guaranteed ROI solutions for fraud detection, 
              loan underwriting, compliance automation, and customer service optimization.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/start-blueprint">
                <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
                  Get Your Banking Blueprint
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button 
                onClick={() => document.getElementById('case-study')?.scrollIntoView({ behavior: 'smooth' })}
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white/10"
              >
                View Case Studies
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Challenges */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Banking Industry Challenges We Solve
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Financial institutions face unique operational challenges that AI can solve. 
              Here are the most common pain points we address.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {challenges?.map((challenge: any, index: number) => (
              <Card key={index} className="card-hover p-6 text-center">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertCircle className="h-6 w-6 text-red-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {challenge}
                </h3>
                <div className="text-sm text-gray-600">
                  Costing institutions millions in lost efficiency and compliance risk
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Solutions */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Proven AI Solutions for Banking
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Our specialized AI solutions address your most critical operational challenges 
              with measurable ROI and complete ownership.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Fraud Detection */}
            <Card className="card-hover">
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center">
                    <Shield className="h-8 w-8 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Fraud Detection</h3>
                    <p className="text-gray-600">Real-time transaction monitoring</p>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  AI-powered fraud detection that reduces false positives by 85% while catching 
                  99.7% of actual fraud attempts. Real-time analysis of transaction patterns, 
                  customer behavior, and risk indicators.
                </p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="text-center p-4 bg-red-50 rounded-lg">
                    <div className="text-2xl font-bold text-red-600">85%</div>
                    <div className="text-sm text-gray-600">Fewer False Positives</div>
                  </div>
                  <div className="text-center p-4 bg-red-50 rounded-lg">
                    <div className="text-2xl font-bold text-red-600">$2.1M</div>
                    <div className="text-sm text-gray-600">Annual Savings</div>
                  </div>
                </div>

                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-success mr-2" />
                    Real-time transaction scoring
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-success mr-2" />
                    Behavioral pattern analysis
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-success mr-2" />
                    Automated case management
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Loan Underwriting */}
            <Card className="card-hover">
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center">
                    <FileText className="h-8 w-8 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Loan Underwriting</h3>
                    <p className="text-gray-600">Automated risk assessment</p>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Intelligent loan underwriting that reduces processing time from 5-7 days to 
                  4 hours while improving approval accuracy by 40%. Automated document analysis 
                  and risk scoring.
                </p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">92%</div>
                    <div className="text-sm text-gray-600">Time Reduction</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">$4.8M</div>
                    <div className="text-sm text-gray-600">Annual Impact</div>
                  </div>
                </div>

                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-success mr-2" />
                    Document verification automation
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-success mr-2" />
                    Credit risk scoring models
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-success mr-2" />
                    Regulatory compliance checks
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Customer Service */}
            <Card className="card-hover">
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center">
                    <Users className="h-8 w-8 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Customer Service AI</h3>
                    <p className="text-gray-600">Intelligent support automation</p>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  AI-powered customer service that handles 70% of inquiries automatically while 
                  improving customer satisfaction scores by 35%. Natural language processing for 
                  complex banking queries.
                </p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">70%</div>
                    <div className="text-sm text-gray-600">Automated Resolution</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">$1.3M</div>
                    <div className="text-sm text-gray-600">Cost Reduction</div>
                  </div>
                </div>

                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-success mr-2" />
                    24/7 intelligent chatbot
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-success mr-2" />
                    Account inquiry automation
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-success mr-2" />
                    Escalation to human agents
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Compliance Automation */}
            <Card className="card-hover">
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-orange-500/10 rounded-full flex items-center justify-center">
                    <Building2 className="h-8 w-8 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Compliance Automation</h3>
                    <p className="text-gray-600">Regulatory requirement tracking</p>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Automated compliance monitoring that reduces manual review time by 90% while 
                  ensuring 100% regulatory adherence. Real-time tracking of BSA, AML, and 
                  other banking regulations.
                </p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">90%</div>
                    <div className="text-sm text-gray-600">Less Manual Review</div>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">$950K</div>
                    <div className="text-sm text-gray-600">Compliance Savings</div>
                  </div>
                </div>

                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-success mr-2" />
                    BSA/AML monitoring automation
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-success mr-2" />
                    Regulatory reporting generation
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-success mr-2" />
                    Risk assessment automation
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Case Study Spotlight */}
      {bankingCases?.[0] && (
        <section id="case-study" className="py-20 bg-white">
          <div className="container-custom">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Banking Success Story
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                Real results from a real implementation. See how we helped transform 
                operations and deliver measurable ROI.
              </p>
            </div>

            <Card className="max-w-5xl mx-auto card-hover">
              <CardContent className="p-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                  <div className="lg:col-span-2 space-y-6">
                    <div>
                      <div className="text-sm text-primary font-medium mb-2">
                        {bankingCases[0].industry} • {bankingCases[0].client_code_name}
                      </div>
                      <h3 className="text-3xl font-bold text-gray-900 mb-4">
                        Intelligent Fraud Detection System
                      </h3>
                      <p className="text-gray-600 text-lg leading-relaxed">
                        {bankingCases[0].problem}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-xl font-semibold text-gray-900 mb-4">Implementation Results:</h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-success/10 p-4 rounded-lg text-center">
                          <div className="text-2xl font-bold text-success">{bankingCases[0].results?.roi_percentage}%</div>
                          <div className="text-sm text-gray-600">ROI Achieved</div>
                        </div>
                        <div className="bg-primary/10 p-4 rounded-lg text-center">
                          <div className="text-2xl font-bold text-primary">{bankingCases[0].results?.annual_cost_savings}</div>
                          <div className="text-sm text-gray-600">Annual Savings</div>
                        </div>
                        <div className="bg-accent/10 p-4 rounded-lg text-center">
                          <div className="text-2xl font-bold text-accent">14 weeks</div>
                          <div className="text-sm text-gray-600">Implementation</div>
                        </div>
                      </div>
                    </div>

                    <div className="border-l-4 border-primary pl-6">
                      <p className="text-lg italic text-gray-700 mb-3">
                        "{bankingCases[0].testimonial_snippet}"
                      </p>
                      <p className="text-sm font-medium text-gray-900">
                        — CTO, {bankingCases[0].client_code_name}
                      </p>
                    </div>
                  </div>

                  <div className="bg-gradient-primary text-white rounded-xl p-8">
                    <h4 className="text-xl font-bold mb-6 text-center">Key Achievements</h4>
                    
                    <div className="space-y-6">
                      <div className="text-center">
                        <div className="text-4xl font-bold mb-2">{bankingCases[0].results?.efficiency_gain}</div>
                        <div className="text-sm opacity-80">Efficiency Improvement</div>
                      </div>
                      
                      <div className="text-center">
                        <div className="text-4xl font-bold mb-2">{bankingCases[0].results?.annual_cost_savings}</div>
                        <div className="text-sm opacity-80">Annual Savings</div>
                      </div>
                      
                      <div className="text-center">
                        <div className="text-4xl font-bold mb-2">{bankingCases[0].results?.time_to_value}</div>
                        <div className="text-sm opacity-80">Time to Value</div>
                      </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-white/30">
                      <div className="flex items-center justify-center space-x-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 text-yellow-300 fill-current" />
                        ))}
                      </div>
                      <p className="text-xs text-center opacity-80">
                        100% Client Satisfaction Rating
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      )}

      {/* Banking-Specific ROI Calculator */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Banking ROI Calculator
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Calculate potential savings specific to banking operations. 
              See how AI can impact your loan processing, compliance, and customer service costs.
            </p>
          </div>

          <ROICalculator />
        </div>
      </section>

      {/* Why Choose Innorve for Banking */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Banks Choose Innorve
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              We understand the unique challenges and regulatory requirements 
              of the banking industry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {differentiators?.map((diff: any, index: number) => {
              const icons = [Shield, Zap, Building2];
              const Icon = icons[index % icons.length];
              const colors = ['text-primary', 'text-success', 'text-accent'];
              
              return (
                <Card key={index} className="card-hover text-center p-8">
                  <div className={`w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6`}>
                    <Icon className={`h-8 w-8 ${colors[index % colors.length]}`} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    {diff.split(':')[0]}
                  </h3>
                  <p className="text-gray-600">
                    {diff.split(':')[1]?.trim() || diff}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Transform Your Banking Operations?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Get your guaranteed Banking AI Blueprint in just 2 weeks. Fixed $20K investment 
            with money-back guarantee if we don't identify 10X+ ROI opportunities.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/start-blueprint">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100 px-8 py-4 text-lg">
                Start Your Banking Blueprint
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/catalyst-model">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-4 text-lg">
                Learn About Our Process
              </Button>
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">$20K</div>
              <div className="opacity-80">Fixed Investment</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">2 Weeks</div>
              <div className="opacity-80">Blueprint Delivery</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">10X ROI</div>
              <div className="opacity-80">Or Money Back</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">95%</div>
              <div className="opacity-80">Avg Efficiency Gain</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
