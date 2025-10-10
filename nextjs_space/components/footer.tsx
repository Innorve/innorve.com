
import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-neutral-dark text-white">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="text-3xl font-bold mb-4">
              <span className="text-secondary">INNORVE</span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Stop Renting Intelligence. Own It. We deliver guaranteed ROI, complete ownership, 
              and rapid value for financial services through our proven Catalyst Model.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin size={16} className="text-secondary" />
                <span className="text-gray-300">
                  6600 Chase Oaks Boulevard #150, Plano, TX 75023
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-secondary" />
                <span className="text-gray-300">hello@innorve.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-secondary" />
                <span className="text-gray-300">(214) 555-0123</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Solutions</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/solutions/banking" className="text-gray-300 hover:text-secondary transition-colors">
                  Banking & Credit Unions
                </Link>
              </li>
              <li>
                <Link href="/solutions/insurance" className="text-gray-300 hover:text-secondary transition-colors">
                  Insurance
                </Link>
              </li>
              <li>
                <Link href="/solutions/healthcare" className="text-gray-300 hover:text-secondary transition-colors">
                  Healthcare
                </Link>
              </li>
              <li>
                <Link href="/solutions/manufacturing" className="text-gray-300 hover:text-secondary transition-colors">
                  Manufacturing
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-secondary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/catalyst-model" className="text-gray-300 hover:text-secondary transition-colors">
                  The Catalyst Model
                </Link>
              </li>
              <li>
                <Link href="/why-innorve" className="text-gray-300 hover:text-secondary transition-colors">
                  Why Innorve
                </Link>
              </li>
              <li>
                <Link href="/resources" className="text-gray-300 hover:text-secondary transition-colors">
                  Resources
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 Innorve. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span className="text-sm text-gray-400">SOC 2 Type II Certified</span>
            <span className="text-sm text-gray-400">ISO 27001 Compliant</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
