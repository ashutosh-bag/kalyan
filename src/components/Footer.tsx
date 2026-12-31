'use client';

import React from 'react';
import Link from 'next/link';
import BrandLogoVideo from './BrandLogoVideo';

export default function Footer() {
  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Projects', href: '/projects' },
    { name: 'Gallery', href: '/gallery' },
    { name: '360° View', href: '/#360-view' },
    { name: 'FAQ', href: '/qa' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <footer className="bg-[#FAF8F5] border-t border-[#1A1815]/8 pt-12 sm:pt-14 pb-8 sm:pb-10 px-4 sm:px-6 lg:px-8 text-[#5C564E] overflow-x-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-10 sm:pb-12 border-b border-[#1A1815]/10">

          {/* Brand & Studio Info (Col 1-5) */}
          <div className="lg:col-span-5 space-y-4 min-w-0">
            <div className="flex flex-col items-start space-y-3">
              <div className="h-24 sm:h-32 lg:h-40 max-w-full aspect-[138/83] bg-transparent overflow-hidden flex-shrink-0 flex items-center justify-center">
                <BrandLogoVideo className="w-full h-full object-contain" />
              </div>
              <div className="flex flex-col">
                <span className="font-playfair font-bold text-xl sm:text-2xl text-[#1A1815]">
                  Kalyan Design Studio
                </span>
                <span className="text-[11px] sm:text-xs tracking-widest uppercase text-[#9C5427] font-bold mt-1">
                  Architecture &bull; Interiors &bull; Odisha
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#5C564E] leading-relaxed max-w-sm pt-2">
              Kalyan Design Studio is an interior design and turnkey execution studio in Bhubaneswar, designing homes, hotels and offices across Odisha with 3D design, itemised pricing and a 45-day handover.
            </p>

            {/* Direct Contact Info */}
            <div className="space-y-2.5 pt-2 text-xs sm:text-[13px] text-[#5C564E]">
              <div className="flex items-start gap-2.5">
                <span className="text-[#9C5427] font-mono shrink-0" aria-hidden="true">📍</span>
                <span className="leading-relaxed">3181/5466, Puri–NH Bypass, Baragada, Bhubaneswar, Odisha 751018</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-[#9C5427] font-mono shrink-0" aria-hidden="true">📞</span>
                <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
                  <a href="tel:+917504041040" className="hover:text-[#1A1815] transition-colors font-semibold whitespace-nowrap">
                    +91 75040 41040
                  </a>
                  <span aria-hidden="true">/</span>
                  <a href="tel:07504041040" className="hover:text-[#1A1815] transition-colors font-semibold whitespace-nowrap">
                    075040 41040
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-[#9C5427] font-mono shrink-0" aria-hidden="true">✉️</span>
                <a href="mailto:info@kalyandesignstudio.com" className="hover:text-[#1A1815] transition-colors font-semibold break-all sm:break-normal">
                  info@kalyandesignstudio.com
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-[#9C5427] font-mono shrink-0" aria-hidden="true">🕒</span>
                <span>Monday–Saturday, 10:00 AM–8:00 PM &bull; Sunday by appointment</span>
              </div>
            </div>
          </div>

          {/* Navigation Links (Col 6-8) */}
          <div className="lg:col-span-3 min-w-0">
            <h4 className="text-xs uppercase tracking-[0.25em] text-[#9C5427] font-bold mb-4">
              Explore
            </h4>
            <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-1 gap-x-6 gap-y-2.5">
              {navLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-xs sm:text-sm uppercase tracking-wider text-[#68625A] hover:text-[#9C5427] transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Google Maps Embed (Col 9-12) */}
          <div className="md:col-span-2 lg:col-span-4 space-y-4 min-w-0">
            <h4 className="text-xs uppercase tracking-[0.25em] text-[#9C5427] font-bold">
              Visit Our Studio
            </h4>
            <div className="w-full h-44 sm:h-48 lg:h-44 rounded-2xl overflow-hidden border border-[#9C5427]/25 bg-white shadow-md">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14703.497116044074!2d85.86106134999999!3d20.251747199999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a19a76aa3db6109%3A0x9796e53a6bd98373!2sKalyan+Design+Studio!5e0!3m2!1sen!2sin!4v1633363360744!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                title="Kalyan Design Studio Location Map"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <p className="text-[11px] text-[#7C6F5E] ">
              Baragada, Puri–NH Bypass, Bhubaneswar &bull; Projects across Odisha
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col lg:flex-row items-center justify-between text-xs text-[#7C6F5E] gap-4 text-center lg:text-left">
          <p className="leading-relaxed">&copy; {new Date().getFullYear()} Kalyan Design Studio. All rights reserved. Baragada, Bhubaneswar, Odisha 751018.</p>
          <div className="flex flex-wrap items-center justify-center lg:justify-end gap-x-3 sm:gap-x-4 gap-y-2">
            <a href="tel:+917504041040" className="hover:text-[#1A1815] transition-colors font-medium whitespace-nowrap">+91 75040 41040</a>
            <span className="hidden sm:inline" aria-hidden="true">&bull;</span>
            <a href="mailto:info@kalyandesignstudio.com" className="hover:text-[#1A1815] transition-colors break-all sm:break-normal">info@kalyandesignstudio.com</a>
            <span className="hidden sm:inline" aria-hidden="true">&bull;</span>
            <a href="https://g.co/kgs/VwVxACj" target="_blank" rel="noopener noreferrer" className="hover:text-[#1A1815] transition-colors whitespace-nowrap">Read Our Google Reviews</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
