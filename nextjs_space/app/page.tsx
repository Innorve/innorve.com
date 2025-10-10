
import Header from '@/components/header';
import Footer from '@/components/footer';
import HeroSection from '@/components/hero-section';
import StatsSection from '@/components/stats-section';
import ComparisonSlider from '@/components/comparison-slider';
import InteractiveTimeline from '@/components/interactive-timeline';
import ROICalculator from '@/components/roi-calculator';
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
  Heart,
  Factory,
  Star,
  Quote
} from 'lucide-react';

// Load content data
import contentData from '@/data/innorve_content.json';

export default function HomePage() {
  const { testimonials, caseStudies } = contentData;

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <HeroSection />

      {/* Trust Bar */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container-custom">
          <div className="text-center">
            <p className="text-gray-600 text-sm mb-8">Trusted by leading financial institutions</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-800">SOC 2</div>
                <div className="text-xs text-gray-600">Type II Certified</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-800">ISO 27001</div>
                <div className="text-xs text-gray-600">Compliant</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-800">$2.3M+</div>
                <div className="text-xs text-gray-600">Avg Savings</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-800">95%</div>
                <div className="text-xs text-gray-600">Effort Reduction</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Problem Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              The Traditional AI Consulting Model is Broken
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg">
              Financial institutions are tired of empty promises, vendor lock-in, 
              and solutions they can never truly own. There has to be a better way.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center p-8 bg-red-50 border-red-200">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">No ROI Guarantee</h3>
              <p className="text-gray-600">
                Consultants promise the world but rarely guarantee results. 
                You pay millions with no assurance of actual value delivery.
              </p>
            </Card>

            <Card className="text-center p-8 bg-red-50 border-red-200">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Vendor Lock-In</h3>
              <p className="text-gray-600">
                You rent intelligence forever. No source code, no IP transfer, 
                just endless subscription fees and dependence on external vendors.
              </p>
            </Card>

            <Card className="text-center p-8 bg-red-50 border-red-200">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Endless Timelines</h3>
              <p className="text-gray-600">
                6-18 month implementations that somehow always run over schedule and budget. 
                Meanwhile, your competition is gaining ground.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* The Innorve Difference */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              The Innorve Difference
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Experience the power of comparison. See how our approach differs 
              from traditional consulting models.
            </p>
          </div>

          <ComparisonSlider />
        </div>
      </section>

      {/* The Catalyst Model */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              The Catalyst Model
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Our proven three-pillar approach that de-risks your AI investment 
              and accelerates time to value.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card className="card-hover text-center p-8 bg-white">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6 text-white">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                AI Strategist Co-Pilot
              </h3>
              <p className="text-gray-600 mb-6">
                We embed with your team as your internal AI experts, understanding 
                your business processes and identifying high-impact opportunities.
              </p>
              <div className="space-y-2 text-sm text-gray-500">
                <div className="flex items-center justify-center">
                  <CheckCircle className="h-4 w-4 mr-2 text-success" />
                  Process mapping & analysis
                </div>
                <div className="flex items-center justify-center">
                  <CheckCircle className="h-4 w-4 mr-2 text-success" />
                  Stakeholder alignment
                </div>
                <div className="flex items-center justify-center">
                  <CheckCircle className="h-4 w-4 mr-2 text-success" />
                  Data landscape assessment
                </div>
              </div>
            </Card>

            <Card className="card-hover text-center p-8 bg-white border-2 border-primary shadow-lg shadow-primary/20">
              <div className="w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-6 text-white">
                <Zap className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Guaranteed ROI Blueprint
              </h3>
              <p className="text-gray-600 mb-6">
                Fixed-price $20K investment delivered in 2 weeks with money-back 
                guarantee if we don't identify 10X ROI opportunities.
              </p>
              <div className="space-y-2 text-sm text-gray-500">
                <div className="flex items-center justify-center">
                  <CheckCircle className="h-4 w-4 mr-2 text-success" />
                  Prioritized use cases with ROI
                </div>
                <div className="flex items-center justify-center">
                  <CheckCircle className="h-4 w-4 mr-2 text-success" />
                  Technical architecture design
                </div>
                <div className="flex items-center justify-center font-bold text-accent">
                  <Shield className="h-4 w-4 mr-2" />
                  Money-back guarantee
                </div>
              </div>
            </Card>

            <Card className="card-hover text-center p-8 bg-white">
              <div className="w-16 h-16 bg-gradient-to-r from-success to-green-400 rounded-full flex items-center justify-center mx-auto mb-6 text-white">
                <Building2 className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Build-Here, Run-There
              </h3>
              <p className="text-gray-600 mb-6">
                Complete ownership model. You get source code, documentation, 
                and IP transfer. Run it in your environment, on your terms.
              </p>
              <div className="space-y-2 text-sm text-gray-500">
                <div className="flex items-center justify-center">
                  <CheckCircle className="h-4 w-4 mr-2 text-success" />
                  Complete source code
                </div>
                <div className="flex items-center justify-center">
                  <CheckCircle className="h-4 w-4 mr-2 text-success" />
                  Full documentation
                </div>
                <div className="flex items-center justify-center">
                  <CheckCircle className="h-4 w-4 mr-2 text-success" />
                  Knowledge transfer
                </div>
              </div>
            </Card>
          </div>

          <InteractiveTimeline />
        </div>
      </section>

      {/* Proof Points */}
      <StatsSection />

      {/* Featured Case Study */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Success Story Spotlight
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Real results from real implementations. Here's how we helped 
              transform operations and deliver measurable ROI.
            </p>
          </div>

          {caseStudies?.[0] && (
            <Card className="max-w-4xl mx-auto card-hover">
              <CardContent className="p-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="text-sm text-primary font-medium mb-2">
                      {caseStudies[0].industry} • {caseStudies[0].client_code_name}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      Intelligent Fraud Detection System
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {caseStudies[0].problem}
                    </p>
                    <div className="space-y-3">
                      <h4 className="font-semibold text-gray-900">Key Results:</h4>
                      <ul className="space-y-2">
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-success mt-0.5 mr-3 flex-shrink-0" />
                          <span className="text-gray-700">{caseStudies[0].results?.efficiency_gain}</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-success mt-0.5 mr-3 flex-shrink-0" />
                          <span className="text-gray-700">{caseStudies[0].results?.annual_cost_savings}</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-success mt-0.5 mr-3 flex-shrink-0" />
                          <span className="text-gray-700">{caseStudies[0].results?.time_to_value}</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="bg-gradient-primary text-white rounded-xl p-8">
                    <div className="text-center">
                      <div className="text-5xl font-bold mb-2">
                        {caseStudies[0].results?.roi_percentage}%
                      </div>
                      <div className="text-lg opacity-90 mb-6">ROI Achieved</div>
                      
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div>
                          <div className="text-2xl font-bold">
                            {caseStudies[0].results?.annual_cost_savings?.split(' ')[0] || '$52M'}
                          </div>
                          <div className="text-sm opacity-80">Annual Savings</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold">14 weeks</div>
                          <div className="text-sm opacity-80">Implementation</div>
                        </div>
                      </div>

                      <blockquote className="italic text-sm opacity-90">
                        "{caseStudies[0].testimonial_snippet}"
                      </blockquote>
                      <p className="text-xs mt-2 opacity-70">
                        — CTO, {caseStudies[0].client_code_name}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* ROI Calculator */}
      <section id="calculator" className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Calculate Your Potential Savings
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Use our interactive calculator to estimate your organization's 
              AI transformation ROI with Innorve's approach.
            </p>
          </div>

          <ROICalculator />
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Industries We Serve
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Specialized AI solutions tailored to your industry's unique 
              challenges and regulatory requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Link href="/solutions/banking">
              <Card className="card-hover text-center p-8 h-full group">
                <div className="relative aspect-video bg-blue-100 rounded-lg mb-6 overflow-hidden">
                  <Image
                    src="https://images.adsttc.com/media/images/6100/334e/80bf/e201/641f/2e9a/newsletter/2-pro-np-reception-toward-niche.jpg"
                    alt="Banking Interior"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex items-center justify-center mb-4">
                  <Building2 className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Banking & Credit Unions
                </h3>
                <p className="text-gray-600 text-sm">
                  Fraud detection, loan underwriting, compliance automation, 
                  and customer service optimization.
                </p>
                <div className="mt-4 flex items-center justify-center text-primary group-hover:translate-x-1 transition-transform">
                  <span className="text-sm font-medium">Learn More</span>
                  <ArrowRight className="ml-2 h-4 w-4" />
                </div>
              </Card>
            </Link>

            <Card className="card-hover text-center p-8 h-full group">
              <div className="relative aspect-video bg-green-100 rounded-lg mb-6 overflow-hidden">
                <Image
                  src="https://riskandinsurance.com/wp-content/uploads/2025/09/GettyImages-1477032948-700.jpg"
                  alt="Insurance Office"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex items-center justify-center mb-4">
                <Shield className="h-8 w-8 text-success" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Insurance
              </h3>
              <p className="text-gray-600 text-sm">
                Claims processing, risk assessment, policy optimization, 
                and regulatory compliance automation.
              </p>
              <div className="mt-4 flex items-center justify-center text-success group-hover:translate-x-1 transition-transform">
                <span className="text-sm font-medium">Learn More</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </div>
            </Card>

            <Card className="card-hover text-center p-8 h-full group">
              <div className="relative aspect-video bg-red-100 rounded-lg mb-6 overflow-hidden">
                <Image
                  src="https://www.bayfronthealth.com/-/media/images/bayfront-health/bayfront-health-st-pete-medical-technology-school-mobile.jpg"
                  alt="Healthcare Technology"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex items-center justify-center mb-4">
                <Heart className="h-8 w-8 text-red-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Healthcare
              </h3>
              <p className="text-gray-600 text-sm">
                Revenue cycle optimization, clinical decision support, 
                and operational efficiency improvements.
              </p>
              <div className="mt-4 flex items-center justify-center text-red-500 group-hover:translate-x-1 transition-transform">
                <span className="text-sm font-medium">Learn More</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </div>
            </Card>

            <Card className="card-hover text-center p-8 h-full group">
              <div className="relative aspect-video bg-orange-100 rounded-lg mb-6 overflow-hidden">
                <Image
                  src="https://etd.gsfc.nasa.gov/wp-content/uploads/2024/12/machining-technology.png"
                  alt="Manufacturing Technology"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex items-center justify-center mb-4">
                <Factory className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Manufacturing
              </h3>
              <p className="text-gray-600 text-sm">
                Predictive maintenance, quality control, supply chain 
                optimization, and production planning.
              </p>
              <div className="mt-4 flex items-center justify-center text-orange-500 group-hover:translate-x-1 transition-transform">
                <span className="text-sm font-medium">Learn More</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Real feedback from executives who chose Innorve for their 
              AI transformation journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials?.slice(0, 3)?.map((testimonial: any, index: number) => (
              <Card key={index} className="card-hover p-6 bg-white">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <Quote className="h-6 w-6 text-gray-400 mb-4" />
                <blockquote className="text-gray-700 mb-6 italic leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>
                <div>
                  <div className="font-semibold text-gray-900">
                    {testimonial.client_role}
                  </div>
                  <div className="text-sm text-gray-600">
                    {testimonial.client_company}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Own Your Intelligence?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Stop renting AI solutions. Get your guaranteed ROI Blueprint in just 2 weeks 
            with our money-back guarantee. Transform your operations, own the results.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/start-blueprint">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100 px-8 py-4 text-lg">
                Start Your Blueprint Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/catalyst-model">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-4 text-lg">
                Learn About Our Process
              </Button>
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">$20K</div>
              <div className="opacity-80">Fixed Blueprint Price</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">2 Weeks</div>
              <div className="opacity-80">Guaranteed Delivery</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">10X ROI</div>
              <div className="opacity-80">Or Money Back</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
