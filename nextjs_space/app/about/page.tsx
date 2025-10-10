
'use client';

import Header from '@/components/header';
import Footer from '@/components/footer';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  ArrowRight, 
  Users, 
  Target, 
  Award, 
  Globe,
  MapPin,
  Mail,
  Phone,
  Linkedin
} from 'lucide-react';

// Load team data
import contentData from '@/data/innorve_content.json';

export default function AboutPage() {
  const { executives } = contentData;

  const teamImages = [
    'https://cdn.abacus.ai/images/dac905b9-389c-408c-a892-b4fc499d3299.png', // CEO
    'https://cdn.abacus.ai/images/e8c1d38c-2e95-4cca-b7ec-e2c82290d313.png', // CTO
    'https://cdn.abacus.ai/images/a1814d79-0765-4094-aca7-842d94a66ca9.png', // VP Delivery
    'https://cdn.abacus.ai/images/9509c98f-a9f2-4615-9b12-de1ecfae0724.png', // Chief AI Officer
    'https://cdn.abacus.ai/images/b02149ab-7376-4c62-a3dc-e3bc0f386860.png', // CFO
    'https://cdn.abacus.ai/images/abe2f24b-5140-426f-9b10-ae397be99877.png'  // VP Product
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-secondary text-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Transforming Financial Services
              <span className="block text-accent">Through Owned Intelligence</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              We founded Innorve because we believe financial institutions deserve better 
              than rented AI solutions and empty promises.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Founded in 2023 by a team of former Goldman Sachs, Stripe, and Meta executives, 
                  Innorve emerged from a simple frustration: why do financial institutions have to 
                  choose between expensive consultants who never guarantee results and SaaS vendors 
                  who create permanent dependencies?
                </p>
                <p>
                  After witnessing countless failed AI initiatives costing millions with little to 
                  show for it, we knew there had to be a better way. Traditional consulting models 
                  are broken—they focus on billable hours instead of business outcomes, create 
                  vendor lock-in instead of empowerment, and promise transformation without 
                  taking any real risk.
                </p>
                <p>
                  That's why we created the Catalyst Model: a revolutionary approach that guarantees 
                  10X ROI identification, ensures complete client ownership, and delivers measurable 
                  results in weeks, not years.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-video bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl p-8">
                <div className="h-full flex flex-col justify-center space-y-8">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-primary mb-2">2023</div>
                    <div className="text-gray-600">Founded</div>
                  </div>
                  <div className="grid grid-cols-3 gap-8 text-center">
                    <div>
                      <div className="text-3xl font-bold text-success">95%</div>
                      <div className="text-sm text-gray-600">Avg Efficiency Gain</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-accent">$2.3M</div>
                      <div className="text-sm text-gray-600">Avg Annual Savings</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-secondary">100%</div>
                      <div className="text-sm text-gray-600">Client Ownership</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our Mission, Vision & Values
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Everything we do is guided by our commitment to client ownership, 
              guaranteed outcomes, and rapid value delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="card-hover text-center p-8">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600">
                To eliminate the risk, uncertainty, and dependency that plague AI transformations 
                by delivering guaranteed outcomes and complete client ownership.
              </p>
            </Card>

            <Card className="card-hover text-center p-8">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600">
                A world where every financial institution owns their intelligence, controls 
                their destiny, and achieves unprecedented operational efficiency through AI.
              </p>
            </Card>

            <Card className="card-hover text-center p-8">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Our Values</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="font-semibold text-gray-900">Guaranteed Outcomes</div>
                <div className="font-semibold text-gray-900">Complete Ownership</div>
                <div className="font-semibold text-gray-900">Radical Transparency</div>
                <div className="font-semibold text-gray-900">Client Success First</div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Leadership Team
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Our leadership team brings together decades of experience from top-tier 
              financial institutions and technology companies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {executives?.map((member: any, index: number) => (
              <Card key={index} className="card-hover">
                <CardContent className="p-8 text-center">
                  <div className="relative w-32 h-32 mx-auto mb-6">
                    <Image
                      src={teamImages[index] || '/images/placeholder-person.jpg'}
                      alt={member.name}
                      fill
                      className="object-cover rounded-full"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-primary font-medium mb-4">
                    {member.title}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {member.short_bio}
                  </p>
                  <div className="flex justify-center space-x-3">
                    <Button size="sm" variant="ghost" className="p-2">
                      <Linkedin className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="ghost" className="p-2">
                      <Mail className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Company Info */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Why Choose Innorve?
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Award className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Proven Track Record
                    </h3>
                    <p className="text-gray-600">
                      95% average efficiency improvements and $2.3M average annual savings 
                      across all implementations.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Target className="h-6 w-6 text-success" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Guaranteed Results
                    </h3>
                    <p className="text-gray-600">
                      Money-back guarantee if we don't identify 10X+ ROI opportunities 
                      in your Blueprint.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Expert Team
                    </h3>
                    <p className="text-gray-600">
                      Former executives from Goldman Sachs, Stripe, Meta, and other 
                      leading financial services and technology companies.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Let's Connect
              </h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-gray-400" />
                  <span className="text-gray-700">
                    6600 Chase Oaks Boulevard #150<br />
                    Plano, TX 75023
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-gray-400" />
                  <span className="text-gray-700">(214) 555-0123</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-gray-400" />
                  <span className="text-gray-700">hello@innorve.com</span>
                </div>
              </div>
              
              <div className="mt-8 pt-8 border-t border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-4">Ready to Start?</h4>
                <div className="space-y-3">
                  <Link href="/start-blueprint">
                    <Button className="w-full btn-primary">
                      Get Your Blueprint
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/resources#calculator">
                    <Button variant="outline" className="w-full border-primary text-primary">
                      Calculate Your ROI
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Careers Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-6">
            Join Our Mission
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            We're always looking for exceptional talent who share our vision of 
            empowering financial institutions through owned AI solutions.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-12">
            <div>
              <h3 className="text-xl font-bold mb-2">Senior AI Engineers</h3>
              <p className="text-sm opacity-80">Build production AI systems for financial services</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Strategy Consultants</h3>
              <p className="text-sm opacity-80">Help clients identify and prioritize AI opportunities</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Implementation Specialists</h3>
              <p className="text-sm opacity-80">Lead client engagements and ensure successful delivery</p>
            </div>
          </div>

          <Button 
            onClick={() => alert('We are actively hiring! Please send your resume to careers@innorve.com with your areas of expertise.')}
            size="lg" 
            className="bg-white text-primary hover:bg-gray-100"
          >
            View Open Positions
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
