
'use client';

import { useState } from 'react';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  CheckCircle, 
  Shield, 
  Clock, 
  Target,
  ArrowRight,
  FileText,
  Calendar,
  DollarSign,
  Users
} from 'lucide-react';

export default function StartBlueprintPage() {
  const [formData, setFormData] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    industry: '',
    primaryChallenge: '',
    preferredStart: '',
    employees: '',
    annualRevenue: '',
    currentAI: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/blueprint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        throw new Error('Failed to submit form');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Error submitting form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="py-20 bg-gradient-to-br from-success/10 to-green-100">
          <div className="container-custom">
            <Card className="max-w-2xl mx-auto text-center">
              <CardContent className="p-12">
                <div className="w-20 h-20 bg-success rounded-full flex items-center justify-center mx-auto mb-8">
                  <CheckCircle className="h-10 w-10 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-gray-900 mb-6">
                  Blueprint Request Received!
                </h1>
                <p className="text-lg text-gray-600 mb-8">
                  Thank you for starting your AI transformation journey with Innorve. 
                  Our team will contact you within 24 hours to schedule your Blueprint kickoff.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center justify-center space-x-3 text-gray-700">
                    <Clock className="h-5 w-5 text-primary" />
                    <span>Next step: Blueprint kickoff call within 24 hours</span>
                  </div>
                  <div className="flex items-center justify-center space-x-3 text-gray-700">
                    <Calendar className="h-5 w-5 text-primary" />
                    <span>Blueprint delivery: 2 weeks from kickoff</span>
                  </div>
                  <div className="flex items-center justify-center space-x-3 text-gray-700">
                    <Shield className="h-5 w-5 text-primary" />
                    <span>10X ROI guarantee or money back</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-secondary text-white">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Your Risk-Free Path to AI Success
          </h1>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Get your guaranteed ROI Blueprint in just 2 weeks. Fixed $20K investment 
            with money-back guarantee if we don't identify 10X+ ROI opportunities.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="h-8 w-8" />
              </div>
              <div className="text-2xl font-bold">$20K</div>
              <div className="opacity-80">Fixed Investment</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8" />
              </div>
              <div className="text-2xl font-bold">2 Weeks</div>
              <div className="opacity-80">Guaranteed Delivery</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8" />
              </div>
              <div className="text-2xl font-bold">10X ROI</div>
              <div className="opacity-80">Or Money Back</div>
            </div>
          </div>
        </div>
      </section>

      {/* What You Get Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              What You Get in Your Blueprint
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              A comprehensive, actionable roadmap that transforms your AI vision 
              into measurable business results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6 card-hover">
              <Target className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Prioritized Use Cases
              </h3>
              <p className="text-gray-600 text-sm">
                Detailed analysis of AI opportunities ranked by ROI potential and implementation complexity.
              </p>
            </Card>

            <Card className="text-center p-6 card-hover">
              <FileText className="h-12 w-12 text-accent mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Technical Architecture
              </h3>
              <p className="text-gray-600 text-sm">
                Complete system design with data flows, integration points, and technology stack recommendations.
              </p>
            </Card>

            <Card className="text-center p-6 card-hover">
              <DollarSign className="h-12 w-12 text-success mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                ROI Calculations
              </h3>
              <p className="text-gray-600 text-sm">
                Detailed financial models showing cost savings, revenue impact, and payback periods for each use case.
              </p>
            </Card>

            <Card className="text-center p-6 card-hover">
              <Calendar className="h-12 w-12 text-secondary mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Implementation Roadmap
              </h3>
              <p className="text-gray-600 text-sm">
                Week-by-week execution plan with milestones, dependencies, and risk mitigation strategies.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* The Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              The Blueprint Process
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              A proven methodology that ensures comprehensive analysis 
              and actionable results in just 2 weeks.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Discovery & Analysis (Days 1-3)</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Deep dive into your business processes, data landscape, and operational challenges. 
                    We conduct stakeholder interviews, process mapping, and data assessment to understand 
                    your unique context and identify high-impact opportunities.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Opportunity Identification (Days 4-7)</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Systematic evaluation of AI use cases across your organization. We analyze each opportunity 
                    for business impact, technical feasibility, and implementation complexity. ROI calculations 
                    are developed using your actual cost and revenue data.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Solution Design (Days 8-12)</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Technical architecture design for priority use cases, including data requirements, 
                    integration points, and technology stack recommendations. We create detailed 
                    specifications ready for development teams.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-success rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                  4
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Blueprint Delivery (Days 13-14)</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Comprehensive documentation delivery including executive summary, detailed findings, 
                    technical specifications, and implementation roadmap. Includes presentation to 
                    stakeholders and Q&A session for clarification.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Start Your Blueprint Today
              </h2>
              <p className="text-gray-600 text-lg">
                Complete the form below to begin your AI transformation journey. 
                Our team will contact you within 24 hours to schedule your kickoff.
              </p>
            </div>

            <Card className="card-hover">
              <CardHeader>
                <CardTitle className="text-center text-2xl">Blueprint Request Form</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="companyName">Company Name *</Label>
                      <Input
                        id="companyName"
                        value={formData.companyName}
                        onChange={(e) => handleChange('companyName', e.target.value)}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="contactName">Your Name *</Label>
                      <Input
                        id="contactName"
                        value={formData.contactName}
                        onChange={(e) => handleChange('contactName', e.target.value)}
                        required
                        className="mt-1"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="email">Business Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        className="mt-1"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="industry">Industry *</Label>
                      <Select value={formData.industry || ""} onValueChange={(value) => handleChange('industry', value)}>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select your industry" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="banking">Banking & Credit Unions</SelectItem>
                          <SelectItem value="insurance">Insurance</SelectItem>
                          <SelectItem value="healthcare">Healthcare</SelectItem>
                          <SelectItem value="manufacturing">Manufacturing</SelectItem>
                          <SelectItem value="retail">Retail & E-commerce</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="employees">Number of Employees</Label>
                      <Select value={formData.employees || ""} onValueChange={(value) => handleChange('employees', value)}>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select company size" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="50-199">50-199 employees</SelectItem>
                          <SelectItem value="200-499">200-499 employees</SelectItem>
                          <SelectItem value="500-999">500-999 employees</SelectItem>
                          <SelectItem value="1000-4999">1,000-4,999 employees</SelectItem>
                          <SelectItem value="5000+">5,000+ employees</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="primaryChallenge">Primary Business Challenge *</Label>
                    <Textarea
                      id="primaryChallenge"
                      value={formData.primaryChallenge}
                      onChange={(e) => handleChange('primaryChallenge', e.target.value)}
                      required
                      rows={4}
                      className="mt-1"
                      placeholder="Describe the main operational challenge you'd like to address with AI (e.g., manual processes, compliance issues, customer service bottlenecks, etc.)"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="preferredStart">Preferred Start Date</Label>
                      <Select value={formData.preferredStart || ""} onValueChange={(value) => handleChange('preferredStart', value)}>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="When would you like to start?" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="immediately">Immediately</SelectItem>
                          <SelectItem value="1-2-weeks">Within 1-2 weeks</SelectItem>
                          <SelectItem value="1-month">Within 1 month</SelectItem>
                          <SelectItem value="quarter">This quarter</SelectItem>
                          <SelectItem value="exploring">Just exploring options</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="annualRevenue">Annual Revenue</Label>
                      <Select value={formData.annualRevenue || ""} onValueChange={(value) => handleChange('annualRevenue', value)}>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select revenue range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="10-50M">$10M - $50M</SelectItem>
                          <SelectItem value="50-100M">$50M - $100M</SelectItem>
                          <SelectItem value="100-500M">$100M - $500M</SelectItem>
                          <SelectItem value="500M-1B">$500M - $1B</SelectItem>
                          <SelectItem value="1B+">$1B+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="currentAI">Current AI Experience</Label>
                    <Textarea
                      id="currentAI"
                      value={formData.currentAI}
                      onChange={(e) => handleChange('currentAI', e.target.value)}
                      rows={3}
                      className="mt-1"
                      placeholder="Describe any existing AI initiatives, tools, or pilots you've implemented (optional)"
                    />
                  </div>

                  <div className="bg-gradient-primary text-white p-6 rounded-lg">
                    <div className="flex items-start space-x-4">
                      <Shield className="h-8 w-8 flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-bold text-lg mb-2">Your Investment & Guarantee</h4>
                        <ul className="space-y-2 text-sm opacity-90">
                          <li>• Fixed $20K investment for comprehensive Blueprint</li>
                          <li>• Guaranteed delivery within 2 weeks of kickoff</li>
                          <li>• Money-back guarantee if we don't identify 10X+ ROI opportunities</li>
                          <li>• No additional costs or hidden fees</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full btn-primary text-lg py-3"
                  >
                    {isSubmitting ? 'Submitting...' : 'Start My Blueprint'}
                    {!isSubmitting && <ArrowRight className="ml-2 h-5 w-5" />}
                  </Button>

                  <p className="text-center text-sm text-gray-600">
                    By submitting this form, you agree to be contacted by our team to discuss your Blueprint. 
                    No commitment required until after our initial consultation.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
