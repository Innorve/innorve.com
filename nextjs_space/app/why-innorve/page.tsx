
import Header from '@/components/header';
import Footer from '@/components/footer';
import ComparisonSlider from '@/components/comparison-slider';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  CheckCircle, 
  ArrowRight, 
  Shield, 
  Zap, 
  Building2,
  Users,
  Target,
  Clock,
  DollarSign,
  Star,
  Award
} from 'lucide-react';

// Load content data
import contentData from '@/data/innorve_content.json';

export default function WhyInnorve() {
  const { testimonials } = contentData;

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-secondary text-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Why Leading Institutions
              <span className="block text-accent">Choose Innorve</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              We're not just another AI consulting firm. We're the only partner that guarantees 
              results, ensures complete ownership, and delivers value in weeks, not years.
            </p>
          </div>
        </div>
      </section>

      {/* The Three Promises */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our Three Unbreakable Promises
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Every engagement is built on these three fundamental guarantees that no 
              other consulting firm or vendor can match.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Promise 1: Guaranteed ROI */}
            <Card className="card-hover text-center p-8 border-2 border-success/20">
              <div className="w-20 h-20 bg-success rounded-full flex items-center justify-center mx-auto mb-6 text-white">
                <DollarSign className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Guaranteed 10X ROI
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                We identify at least 10X ROI opportunities in your Blueprint or you get your money back. 
                No consulting firm puts their fee at risk like we do.
              </p>
              <div className="bg-success/10 p-4 rounded-lg">
                <div className="text-3xl font-bold text-success mb-2">$20K</div>
                <div className="text-sm text-gray-600">Fixed Blueprint Price</div>
                <div className="text-xs text-gray-500 mt-2">Money-back guarantee</div>
              </div>
            </Card>

            {/* Promise 2: Complete Ownership */}
            <Card className="card-hover text-center p-8 border-2 border-primary/20">
              <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 text-white">
                <Shield className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Complete Ownership
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                You own everything we build. Source code, documentation, models, IP rights. 
                No vendor lock-in, no ongoing fees, complete independence.
              </p>
              <div className="bg-primary/10 p-4 rounded-lg">
                <div className="text-3xl font-bold text-primary mb-2">100%</div>
                <div className="text-sm text-gray-600">IP Ownership</div>
                <div className="text-xs text-gray-500 mt-2">Build-Here, Run-There</div>
              </div>
            </Card>

            {/* Promise 3: Rapid Value */}
            <Card className="card-hover text-center p-8 border-2 border-accent/20">
              <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-6 text-white">
                <Zap className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Rapid Value Delivery
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                From Blueprint to production in 4-6 weeks. We deliver measurable results 
                faster than anyone else in the industry.
              </p>
              <div className="bg-accent/10 p-4 rounded-lg">
                <div className="text-3xl font-bold text-accent mb-2">4-6</div>
                <div className="text-sm text-gray-600">Weeks to Value</div>
                <div className="text-xs text-gray-500 mt-2">Wave 1 delivery</div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              How We Compare to Alternatives
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              See exactly how Innorve differs from traditional consultants and SaaS vendors 
              across the metrics that matter most.
            </p>
          </div>

          <Card className="max-w-6xl mx-auto overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-4 text-left text-gray-900 font-semibold">Feature</th>
                    <th className="p-4 text-center text-primary font-semibold bg-primary/5">Innorve</th>
                    <th className="p-4 text-center text-gray-600">Traditional Consultants</th>
                    <th className="p-4 text-center text-gray-600">SaaS Vendors</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="p-4 font-medium">ROI Guarantee</td>
                    <td className="p-4 text-center bg-primary/5">
                      <CheckCircle className="h-5 w-5 text-success mx-auto" />
                      <div className="text-sm text-gray-600 mt-1">10X or money back</div>
                    </td>
                    <td className="p-4 text-center">
                      <div className="text-red-500 font-bold">✗</div>
                      <div className="text-sm text-gray-600 mt-1">No guarantees</div>
                    </td>
                    <td className="p-4 text-center">
                      <div className="text-red-500 font-bold">✗</div>
                      <div className="text-sm text-gray-600 mt-1">No guarantees</div>
                    </td>
                  </tr>
                  <tr className="border-b bg-gray-50">
                    <td className="p-4 font-medium">Code Ownership</td>
                    <td className="p-4 text-center bg-primary/5">
                      <CheckCircle className="h-5 w-5 text-success mx-auto" />
                      <div className="text-sm text-gray-600 mt-1">Complete ownership</div>
                    </td>
                    <td className="p-4 text-center">
                      <div className="text-yellow-500 font-bold">~</div>
                      <div className="text-sm text-gray-600 mt-1">Depends on contract</div>
                    </td>
                    <td className="p-4 text-center">
                      <div className="text-red-500 font-bold">✗</div>
                      <div className="text-sm text-gray-600 mt-1">Never owned</div>
                    </td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-4 font-medium">Data Control</td>
                    <td className="p-4 text-center bg-primary/5">
                      <CheckCircle className="h-5 w-5 text-success mx-auto" />
                      <div className="text-sm text-gray-600 mt-1">Stays in your tenant</div>
                    </td>
                    <td className="p-4 text-center">
                      <CheckCircle className="h-5 w-5 text-success mx-auto" />
                      <div className="text-sm text-gray-600 mt-1">Usually secure</div>
                    </td>
                    <td className="p-4 text-center">
                      <div className="text-red-500 font-bold">✗</div>
                      <div className="text-sm text-gray-600 mt-1">External processing</div>
                    </td>
                  </tr>
                  <tr className="border-b bg-gray-50">
                    <td className="p-4 font-medium">Implementation Speed</td>
                    <td className="p-4 text-center bg-primary/5">
                      <CheckCircle className="h-5 w-5 text-success mx-auto" />
                      <div className="text-sm text-gray-600 mt-1">4-6 weeks</div>
                    </td>
                    <td className="p-4 text-center">
                      <div className="text-red-500 font-bold">✗</div>
                      <div className="text-sm text-gray-600 mt-1">6-18 months</div>
                    </td>
                    <td className="p-4 text-center">
                      <div className="text-yellow-500 font-bold">~</div>
                      <div className="text-sm text-gray-600 mt-1">2-6 months setup</div>
                    </td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-4 font-medium">Ongoing Costs</td>
                    <td className="p-4 text-center bg-primary/5">
                      <CheckCircle className="h-5 w-5 text-success mx-auto" />
                      <div className="text-sm text-gray-600 mt-1">None after delivery</div>
                    </td>
                    <td className="p-4 text-center">
                      <div className="text-yellow-500 font-bold">~</div>
                      <div className="text-sm text-gray-600 mt-1">Maintenance contracts</div>
                    </td>
                    <td className="p-4 text-center">
                      <div className="text-red-500 font-bold">✗</div>
                      <div className="text-sm text-gray-600 mt-1">Monthly/annual fees</div>
                    </td>
                  </tr>
                  <tr className="border-b bg-gray-50">
                    <td className="p-4 font-medium">Customization</td>
                    <td className="p-4 text-center bg-primary/5">
                      <CheckCircle className="h-5 w-5 text-success mx-auto" />
                      <div className="text-sm text-gray-600 mt-1">Fully customized</div>
                    </td>
                    <td className="p-4 text-center">
                      <CheckCircle className="h-5 w-5 text-success mx-auto" />
                      <div className="text-sm text-gray-600 mt-1">High customization</div>
                    </td>
                    <td className="p-4 text-center">
                      <div className="text-red-500 font-bold">✗</div>
                      <div className="text-sm text-gray-600 mt-1">Limited options</div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </section>

      {/* Interactive Comparison */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Experience the Difference
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Use the interactive comparison to see how our approach transforms 
              the traditional consulting experience.
            </p>
          </div>

          <ComparisonSlider />
        </div>
      </section>

      {/* Security & Compliance */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Enterprise Security & Compliance
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              We understand that financial institutions require the highest levels 
              of security and regulatory compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <Card className="card-hover text-center p-8">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                SOC 2 Type II Certified
              </h3>
              <p className="text-gray-600">
                Independently audited security controls ensure your data is protected 
                throughout the entire engagement process.
              </p>
            </Card>

            <Card className="card-hover text-center p-8">
              <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Building2 className="h-8 w-8 text-success" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                ISO 27001 Compliant
              </h3>
              <p className="text-gray-600">
                International standard for information security management systems 
                ensures comprehensive protection of your sensitive data.
              </p>
            </Card>

            <Card className="card-hover text-center p-8">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Data Never Leaves Your Tenant
              </h3>
              <p className="text-gray-600">
                All development and testing happens within your secure environment. 
                Your data maintains complete residency control.
              </p>
            </Card>
          </div>

          <Card className="max-w-3xl mx-auto bg-gradient-primary text-white">
            <CardContent className="p-8 text-center">
              <h4 className="text-2xl font-bold mb-4">
                Regulatory Compliance Expertise
              </h4>
              <p className="mb-6 opacity-90 text-lg">
                Our team includes former regulators and compliance officers from major financial institutions. 
                We build compliance directly into every AI solution from day one.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <div className="font-bold">BSA/AML</div>
                  <div className="text-sm opacity-80">Compliance Built-In</div>
                </div>
                <div>
                  <div className="font-bold">GDPR</div>
                  <div className="text-sm opacity-80">Privacy by Design</div>
                </div>
                <div>
                  <div className="font-bold">CCPA</div>
                  <div className="text-sm opacity-80">Consumer Protection</div>
                </div>
                <div>
                  <div className="font-bold">SOX</div>
                  <div className="text-sm opacity-80">Financial Controls</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Don't just take our word for it. Here's what executives from leading 
              financial institutions say about working with Innorve.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials?.slice(0, 4)?.map((testimonial: any, index: number) => (
              <Card key={index} className="card-hover p-8">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-gray-700 mb-6 italic text-lg leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {testimonial.client_role?.split(' ')?.map((word: string) => word[0])?.join('') || 'C'}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">
                      {testimonial.client_role}
                    </div>
                    <div className="text-sm text-gray-600">
                      {testimonial.client_company}
                    </div>
                    {testimonial.metrics_highlight && (
                      <div className="text-sm font-medium text-success mt-1">
                        {testimonial.metrics_highlight}
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-primary text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Experience the Innorve Difference?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Join the growing number of financial institutions that have chosen ownership 
            over dependency, guarantees over promises, and results over rhetoric.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/start-blueprint">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100 px-8 py-4 text-lg">
                Get Your Guaranteed Blueprint
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/catalyst-model">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-4 text-lg">
                Learn About Our Process
              </Button>
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <Award className="h-8 w-8 mx-auto mb-2 text-accent" />
              <div className="text-2xl font-bold mb-1">10X ROI</div>
              <div className="opacity-80 text-sm">Guaranteed or Money Back</div>
            </div>
            <div>
              <Shield className="h-8 w-8 mx-auto mb-2 text-success" />
              <div className="text-2xl font-bold mb-1">100%</div>
              <div className="opacity-80 text-sm">Complete Ownership</div>
            </div>
            <div>
              <Clock className="h-8 w-8 mx-auto mb-2 text-secondary" />
              <div className="text-2xl font-bold mb-1">4-6 Weeks</div>
              <div className="opacity-80 text-sm">To Production Value</div>
            </div>
            <div>
              <Target className="h-8 w-8 mx-auto mb-2 text-yellow-300" />
              <div className="text-2xl font-bold mb-1">95%</div>
              <div className="opacity-80 text-sm">Avg Efficiency Gain</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
