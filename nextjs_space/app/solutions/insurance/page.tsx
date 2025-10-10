
import Header from '@/components/header';
import Footer from '@/components/footer';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function InsurancePage() {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-success to-green-600 text-white">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            AI Solutions for
            <span className="block text-yellow-300">Insurance Industry</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Transform your insurance operations with AI-powered claims processing, 
            risk assessment, and fraud detection solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/start-blueprint">
              <Button size="lg" className="bg-white text-success hover:bg-gray-100">
                Get Your Insurance Blueprint
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Coming Soon */}
      <section className="py-20 bg-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Insurance Solutions Coming Soon
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            We're finalizing our comprehensive insurance industry solutions. 
            In the meantime, our team can provide immediate insights for your specific needs.
          </p>
          <div className="space-y-4">
            <p className="text-gray-700">
              <strong>Key Areas:</strong> Claims Processing • Risk Assessment • Fraud Detection • Policy Optimization
            </p>
            <Link href="/start-blueprint">
              <Button className="btn-primary">
                Schedule a Consultation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
