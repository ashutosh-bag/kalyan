'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import BrandLogoVideo from './BrandLogoVideo';
import { clearSavedScroll } from './ScrollPersistence';

interface NavbarProps {
  onOpenConsultation?: () => void;
}

const normalizePath = (p: string | null) => {
  if (!p) return '/';
  const cleaned = p.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
};

export default function Navbar({ onOpenConsultation }: NavbarProps) {
  const pathname = usePathname();
  const currentPath = normalizePath(pathname);

  const isServicesPage = currentPath === '/services' || currentPath.startsWith('/services/');
  const isAboutPage = currentPath === '/about' || currentPath.startsWith('/about/');
  const isProjectsPage = currentPath === '/projects' || currentPath.startsWith('/projects/');
  const isGalleryPage = currentPath === '/gallery' || currentPath.startsWith('/gallery/');
  const isContactPage = currentPath === '/contact' || currentPath.startsWith('/contact/');
  const isQaPage = currentPath === '/qa' || currentPath.startsWith('/qa/');
  const isHomePage = currentPath === '/';

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollSection, setScrollSection] = useState('home');

  const activeSection = isContactPage
    ? 'contact'
    : isQaPage
    ? 'qa'
    : isGalleryPage
    ? 'gallery'
    : isProjectsPage
    ? 'projects'
    : isAboutPage
    ? 'about'
    : isServicesPage
    ? 'services'
    : scrollSection;

  const effectiveScrolled =
    isScrolled ||
    isServicesPage ||
    isAboutPage ||
    isProjectsPage ||
    isGalleryPage ||
    isQaPage ||
    isContactPage;

  const updateScrollSpy = useCallback(() => {
    if (!isHomePage) return;

    const scrollY = window.scrollY;
    setIsScrolled(scrollY > 40);

    if (scrollY < 100) {
      setScrollSection('home');
      return;
    }

    // Check if user is scrolled near the bottom of the homepage
    if (
      window.innerHeight + scrollY >=
      document.documentElement.scrollHeight - 80
    ) {
      setScrollSection('360-view');
      return;
    }

    // Ordered bottom-to-top so the deepest visible section passing triggerY wins
    const sectionFlow: { id: string; navId: string }[] = [
      { id: 'google-reviews', navId: '360-view' },
      { id: '360-view', navId: '360-view' },
      { id: 'testimonials-360', navId: '360-view' },
      { id: 'spatial-showcase', navId: 'projects' },
      { id: 'projects', navId: 'projects' },
      { id: 'packages', navId: 'services' },
      { id: 'services', navId: 'services' },
      { id: 'about', navId: 'about' },
      { id: 'home', navId: 'home' },
    ];

    const headerEl = document.getElementById('main-navigation');
    const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 96;
    const triggerY = Math.min(headerHeight + 120, window.innerHeight * 0.38);

    let matchedNav: string | null = null;
    for (const item of sectionFlow) {
      const el = document.getElementById(item.id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= triggerY) {
        matchedNav = item.navId;
        break;
      }
    }

    setScrollSection(matchedNav || 'home');
  }, [isHomePage]);

  useEffect(() => {
    if (!isHomePage) {
      setIsScrolled(true);
      return;
    }

    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === '360-view' || hash === 'testimonials-360') {
        setScrollSection('360-view');
      } else if (hash === 'projects' || hash === 'spatial-showcase') {
        setScrollSection('projects');
      } else if (hash === 'services' || hash === 'packages') {
        setScrollSection('services');
      } else if (hash === 'about') {
        setScrollSection('about');
      } else if (hash === 'home') {
        setScrollSection('home');
      }
      requestAnimationFrame(updateScrollSpy);
    };

    window.addEventListener('scroll', updateScrollSpy, { passive: true });
    window.addEventListener('resize', updateScrollSpy, { passive: true });
    window.addEventListener('hashchange', handleHashChange);

    // Run immediately and after layout settles (covers client-side nav back to /)
    updateScrollSpy();
    handleHashChange();
    const timer = window.setTimeout(updateScrollSpy, 150);

    return () => {
      window.removeEventListener('scroll', updateScrollSpy);
      window.removeEventListener('resize', updateScrollSpy);
      window.removeEventListener('hashchange', handleHashChange);
      window.clearTimeout(timer);
    };
  }, [isHomePage, updateScrollSpy]);

  // Primary navigation items
  const navItems = [
    { name: 'Home', href: '/', id: 'home' },
    { name: 'About', href: '/about', id: 'about' },
    { name: 'Services', href: '/services', id: 'services' },
    { name: 'Projects', href: '/projects', id: 'projects' },
    { name: 'Gallery', href: '/gallery', id: 'gallery' },
    { name: '360° View', href: '/#360-view', id: '360-view' },
    { name: 'Q&A', href: '/qa', id: 'qa' },
    { name: 'Contact', href: '/contact', id: 'contact' },
  ];

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    clearSavedScroll('/');
    if (isHomePage) {
      e.preventDefault();
      setScrollSection('home');
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-navigation"
      className="fixed top-0 left-0 right-0 z-50 bg-[#FAF8F5]/95 backdrop-blur-md py-2 sm:py-2.5 shadow-sm border-b border-[#1A1815]/8 transition-all duration-300 ease-in-out"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Logo: Kalyan Design Studio (Transparent WebM inside solid Navbar) */}
          <Link
            href="/"
            onClick={handleHomeClick}
            className="group flex items-center focus:outline-none flex-shrink-0"
            aria-label="Kalyan Design Studio Home"
          >
            <div
              className={`aspect-[138/83] bg-transparent overflow-hidden flex items-center justify-center transition-all duration-300 group-hover:scale-105 ${
                effectiveScrolled
                  ? 'h-14 sm:h-16 md:h-[72px]'
                  : 'h-16 sm:h-20 md:h-[84px] lg:h-[92px]'
              }`}
            >
              <BrandLogoVideo className="w-full h-full object-contain" />
            </div>
          </Link>

          {/* Center Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center md:space-x-3 lg:space-x-5 xl:space-x-7 text-[11px] lg:text-[13px] xl:text-sm font-semibold tracking-wide uppercase whitespace-nowrap"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    if (item.id === 'home') {
                      handleHomeClick(e);
                      return;
                    }
                    if (isHomePage && item.id === '360-view') {
                      setScrollSection(item.id);
                    }
                  }}
                  className={`relative py-1 transition-all duration-200 ${
                    isActive
                      ? 'text-[#9C5427] font-bold'
                      : 'text-[#1A1815]/80 hover:text-[#9C5427]'
                  }`}
                >
                  <span>{item.name}</span>
                  <span
                    className={`absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-[#9C5427] transition-all duration-200 origin-center ${
                      isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right Action: Quick Site Visit CTA + Mobile Toggle */}
          <div className="flex items-center space-x-3 sm:space-x-4 flex-shrink-0">
            <Link
              href="/contact"
              onClick={(e) => {
                if (onOpenConsultation) {
                  e.preventDefault();
                  onOpenConsultation();
                }
              }}
              className="hidden md:inline-flex items-center gap-1.5 px-3 lg:px-4 py-2 rounded-full text-[11px] lg:text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all duration-200 shadow-xs cursor-pointer bg-[#9C5427] hover:bg-[#85451D] text-white"
            >
              <span>Schedule Free Site Visit</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg transition-colors focus:outline-none text-[#1A1815] hover:text-[#9C5427]"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF8F5] border-t border-[#1A1815]/10 mt-3 px-6 py-6 transition-all duration-300 animate-in fade-in slide-in-from-top-4 shadow-2xl">
          <div className="flex flex-col space-y-3">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    setMobileMenuOpen(false);
                    if (item.id === 'home') {
                      handleHomeClick(e);
                      return;
                    }
                    if (isHomePage && item.id === '360-view') {
                      setScrollSection(item.id);
                    }
                  }}
                  className={`flex items-center justify-between text-base font-bold py-2.5 border-b border-[#1A1815]/6 uppercase tracking-wide transition-colors ${
                    isActive
                      ? 'text-[#9C5427]'
                      : 'text-[#1A1815] hover:text-[#9C5427]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#9C5427]" />
                    )}
                    <span>{item.name}</span>
                  </span>
                  <ArrowUpRight
                    className={`w-4 h-4 ${isActive ? 'opacity-100 text-[#9C5427]' : 'opacity-50'}`}
                  />
                </Link>
              );
            })}

            <div className="pt-2">
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 bg-[#9C5427] hover:bg-[#85451D] text-white font-semibold text-sm rounded-full shadow-sm uppercase tracking-wider"
              >
                <span>Schedule Free Site Visit</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
