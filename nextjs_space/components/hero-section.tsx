
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight, Zap, Shield, Clock } from 'lucide-react';

const heroImages = [
  'https://cdn.abacus.ai/images/4d4a2b4f-d126-40a4-81b9-cce87a0e1e40.png',
  'https://cdn.abacus.ai/images/5522a960-ab10-4eb0-8f6b-a0f48b1cc04b.png',
  'https://cdn.abacus.ai/images/589b3a9c-7d3d-4ec1-af72-e4012043cfb2.png'
];

export default function HeroSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image with Parallax Effect */}
      <div className="absolute inset-0 z-0">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentImageIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="relative w-full h-full">
              <Image
                src={image}
                alt="AI Technology Background"
                fill
                className="object-cover"
                priority={index === 0}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
            </div>
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8 text-white">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Stop Renting Intelligence.{' '}
                <span className="gradient-text bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
                  Own It.
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 max-w-xl">
                Guaranteed ROI. Complete Ownership. Rapid Delivery.
                The AI consulting that financial services has been waiting for.
              </p>
            </div>

            {/* Three Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-success/20 rounded-lg">
                  <Zap className="h-6 w-6 text-success" />
                </div>
                <div>
                  <div className="font-semibold">Guaranteed ROI</div>
                  <div className="text-sm text-gray-300">10X or money back</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-secondary/20 rounded-lg">
                  <Shield className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <div className="font-semibold">Complete Ownership</div>
                  <div className="text-sm text-gray-300">You own everything</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-accent/20 rounded-lg">
                  <Clock className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <div className="font-semibold">Rapid Delivery</div>
                  <div className="text-sm text-gray-300">4-6 weeks to value</div>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/start-blueprint">
                <Button size="lg" className="btn-primary group">
                  Get Your Guaranteed ROI Blueprint
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/resources#calculator">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                  Calculate Your Savings
                </Button>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center space-x-8 text-sm text-gray-300">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full"></div>
                <span>SOC 2 Type II Certified</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full"></div>
                <span>95% Average Effort Reduction</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full"></div>
                <span>$2.3M Average Annual Savings</span>
              </div>
            </div>
          </div>

          {/* Right Side - Interactive Element */}
          <div className="hidden lg:block">
            <div className="relative">
              {/* Floating Cards Animation */}
              <div className="space-y-6">
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 animate-float">
                  <div className="text-white">
                    <div className="text-3xl font-bold text-success">95%</div>
                    <div className="text-gray-300">Effort Reduction</div>
                  </div>
                </div>
                
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 animate-float ml-8" style={{ animationDelay: '1s' }}>
                  <div className="text-white">
                    <div className="text-3xl font-bold text-secondary">4-6</div>
                    <div className="text-gray-300">Weeks to Value</div>
                  </div>
                </div>
                
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 animate-float" style={{ animationDelay: '2s' }}>
                  <div className="text-white">
                    <div className="text-3xl font-bold text-accent">10X+</div>
                    <div className="text-gray-300">ROI Guarantee</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
