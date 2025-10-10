
'use client';

import Link from 'next/link';
import AnimatedCounter from './animated-counter';
import { TrendingUp, Users, Clock, DollarSign } from 'lucide-react';

const stats = [
  {
    icon: TrendingUp,
    value: 95,
    suffix: '%',
    label: 'Average Effort Reduction',
    description: 'Typical efficiency gains across implementations',
    color: 'text-success'
  },
  {
    icon: DollarSign,
    value: 10,
    suffix: 'X+',
    label: 'ROI Identified',
    description: 'Guaranteed in every Blueprint or money back',
    color: 'text-primary'
  },
  {
    icon: Clock,
    value: 6,
    suffix: ' weeks',
    label: 'Wave 1 Delivery',
    description: 'From Blueprint to measurable results',
    color: 'text-secondary'
  },
  {
    icon: DollarSign,
    value: 2.3,
    suffix: 'M',
    prefix: '$',
    label: 'Average Annual Savings',
    description: 'Typical cost reduction per implementation',
    color: 'text-accent'
  }
];

export default function StatsSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Proven Results Across Every Implementation
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our Catalyst Model consistently delivers measurable outcomes. 
            Here's what our clients achieve with Innorve.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center group">
                <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 card-hover">
                  <div className="flex justify-center mb-4">
                    <div className={`p-3 rounded-full bg-gray-100 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`h-8 w-8 ${stat.color}`} />
                    </div>
                  </div>
                  
                  <div className={`text-4xl font-bold mb-2 ${stat.color}`}>
                    <AnimatedCounter 
                      end={stat.value}
                      prefix={stat.prefix || ''}
                      suffix={stat.suffix || ''}
                      duration={2500}
                    />
                  </div>
                  
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {stat.label}
                  </h3>
                  
                  <p className="text-gray-600 text-sm">
                    {stat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-primary text-white rounded-2xl p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">
              Ready to Join Our Success Stories?
            </h3>
            <p className="mb-6 opacity-90">
              Get your guaranteed ROI Blueprint and discover exactly how much your organization can save.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/start-blueprint">
                <button className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                  Start Your Blueprint
                </button>
              </Link>
              <Link href="/resources#calculator">
                <button className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors">
                  Calculate ROI Now
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
