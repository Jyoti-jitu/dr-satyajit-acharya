'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from '@/components/Logo';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Menu, 
  X, 
  ChevronDown, 
  Calendar, 
  Lock,
  Stethoscope,
  Activity,
  Moon,
  Award,
  ShieldCheck,
  FileText
} from 'lucide-react';

export default function Header() {
  const pathname = usePathname();
  const currentPath = pathname || '';
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aboutDropdown, setAboutDropdown] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setAboutDropdown(false);
    setServicesDropdown(false);
  }, [currentPath]);

  // Handle scroll shadow effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => {
    if (!currentPath) return false;
    if (path === '/') return currentPath === '/';
    return currentPath.startsWith(path);
  };

  return (
    <header className={`sticky top-0 z-50 bg-white/98 backdrop-blur-md transition-all duration-200 ${
      scrolled ? 'shadow-md border-b border-slate-200/90' : 'border-b border-slate-100'
    }`}>
      {/* Top Clinical & Emergency Quick-Bar (Slim & High Contrast) */}
      <div className="bg-primary text-white text-[11px] py-1.5 px-4 sm:px-6 lg:px-8 border-b border-primary-600/40">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          
          {/* Hospital Address & Hours */}
          <div className="flex items-center gap-4 truncate">
            <span className="flex items-center gap-1.5 text-accent font-medium truncate">
              <MapPin className="w-3 h-3 text-accent shrink-0" />
              <span className="truncate">SUM Ultimate Medicare, Kalinga Nagar, Bhubaneswar</span>
            </span>
            <span className="hidden xl:flex items-center gap-1.5 text-slate-300 shrink-0">
              <Clock className="w-3 h-3 text-secondary shrink-0" />
              <span>Mon – Sat (10 AM – 4 PM)</span>
            </span>
          </div>
          
          {/* Top Quick Actions */}
          <div className="flex items-center gap-3 shrink-0 ml-auto sm:ml-0 text-[11px] font-medium">
            <a 
              href="tel:+9106743500500" 
              className="flex items-center gap-1 hover:text-accent transition-colors text-slate-200 hover:underline"
              title="Hospital Appointment Desk"
            >
              <Phone className="w-2.5 h-2.5 text-accent" />
              <span className="hidden sm:inline">Desk:</span> 0674 3 500 500
            </a>

            <span className="hidden md:inline text-primary-400">|</span>

            <a 
              href="tel:+9106742661111" 
              className="hidden md:flex items-center gap-1 text-rose-300 hover:text-rose-200 transition-colors"
              title="24x7 Ambulance Helpline"
            >
              <span>Emergency: 0674 266 1111</span>
            </a>

            <span className="hidden sm:inline text-primary-400">|</span>

            <Link 
              href="/admin" 
              className="hidden sm:flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
              title="Doctor / Staff Portal"
            >
              <Lock className="w-2.5 h-2.5 text-accent" />
              <span>Portal</span>
            </Link>
          </div>

        </div>
      </div>

      {/* Main Navbar: Compact 68px Height, Pixel-Perfect Spacing */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[68px] gap-2 lg:gap-4">
          
          {/* Logo & Doctor Title (Fixed, No Shrink) */}
          <Link 
            href="/" 
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-xl shrink-0"
            aria-label="Dr. Satyajit Acharya Home"
          >
            <Logo size="nav" />
          </Link>

          {/* Center Navigation Links (Compact, Single-Line, Clean Active State) */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 text-xs font-semibold text-slate-700 shrink-0">
            
            {/* Home */}
            <Link 
              href="/" 
              className={`px-2.5 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
                currentPath === '/' 
                  ? 'text-primary font-bold bg-primary/10' 
                  : 'hover:text-primary hover:bg-surface-light'
              }`}
            >
              Home
            </Link>

            {/* About Doctor Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setAboutDropdown(true)}
              onMouseLeave={() => setAboutDropdown(false)}
            >
              <button
                className={`px-2.5 py-1.5 rounded-lg whitespace-nowrap transition-colors flex items-center gap-1 ${
                  isActive('/about') || isActive('/awards')
                    ? 'text-primary font-bold bg-primary/10' 
                    : 'hover:text-primary hover:bg-surface-light'
                }`}
                aria-expanded={aboutDropdown}
              >
                <span>About</span>
                <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${aboutDropdown ? 'rotate-180 text-secondary' : 'text-slate-400'}`} />
              </button>

              {aboutDropdown && (
                <div className="absolute top-full left-0 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150 space-y-1">
                  <Link 
                    href="/about"
                    className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-surface-light transition-colors group"
                  >
                    <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-primary group-hover:text-white transition-colors">
                      <Stethoscope className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="font-bold text-navy text-xs group-hover:text-primary">Doctor Biography</div>
                      <div className="text-[10px] text-slate-500">CMC Vellore fellowship & profile</div>
                    </div>
                  </Link>

                  <Link 
                    href="/awards"
                    className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-surface-light transition-colors group"
                  >
                    <div className="w-7 h-7 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-secondary group-hover:text-white transition-colors">
                      <Award className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="font-bold text-navy text-xs group-hover:text-secondary">Awards & Honors</div>
                      <div className="text-[10px] text-slate-500">Gold medal & research awards</div>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            {/* Clinical Services Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setServicesDropdown(true)}
              onMouseLeave={() => setServicesDropdown(false)}
            >
              <button
                className={`px-2.5 py-1.5 rounded-lg whitespace-nowrap transition-colors flex items-center gap-1 ${
                  isActive('/specialities') || isActive('/conditions') || isActive('/procedures')
                    ? 'text-primary font-bold bg-primary/10' 
                    : 'hover:text-primary hover:bg-surface-light'
                }`}
                aria-expanded={servicesDropdown}
              >
                <span>Services</span>
                <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${servicesDropdown ? 'rotate-180 text-secondary' : 'text-slate-400'}`} />
              </button>

              {servicesDropdown && (
                <div className="absolute top-full left-0 w-72 bg-white rounded-2xl shadow-xl border border-slate-100 p-2.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150 space-y-1">
                  <Link 
                    href="/specialities"
                    className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-surface-light transition-colors group"
                  >
                    <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-primary group-hover:text-white transition-colors">
                      <Activity className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="font-bold text-navy text-xs group-hover:text-primary">Clinical Specialities</div>
                      <div className="text-[10px] text-slate-500">Pulmonary, Allergy & Rehab</div>
                    </div>
                  </Link>

                  <Link 
                    href="/conditions"
                    className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-surface-light transition-colors group"
                  >
                    <div className="w-7 h-7 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-secondary group-hover:text-white transition-colors">
                      <ShieldCheck className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="font-bold text-navy text-xs group-hover:text-secondary">Respiratory Conditions</div>
                      <div className="text-[10px] text-slate-500">Asthma, COPD, ILD, Fibrosis</div>
                    </div>
                  </Link>

                  <Link 
                    href="/procedures"
                    className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-surface-light transition-colors group"
                  >
                    <div className="w-7 h-7 rounded-lg bg-accent/40 text-primary flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-primary group-hover:text-white transition-colors">
                      <FileText className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="font-bold text-navy text-xs group-hover:text-primary">Bronchoscopy & Procedures</div>
                      <div className="text-[10px] text-slate-500">Biopsy, BAL, Thoracentesis</div>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            {/* Sleep Clinic (Clean Badge) */}
            <Link 
              href="/sleep-medicine" 
              className={`px-2.5 py-1.5 rounded-lg whitespace-nowrap transition-colors flex items-center gap-1 ${
                currentPath === '/sleep-medicine' 
                  ? 'text-secondary font-bold bg-secondary/10' 
                  : 'hover:text-secondary hover:bg-surface-light'
              }`}
            >
              <Moon className="w-3 h-3 text-secondary" />
              <span>Sleep Clinic</span>
            </Link>

            {/* Articles */}
            <Link 
              href="/blog" 
              className={`px-2.5 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
                isActive('/blog') 
                  ? 'text-primary font-bold bg-primary/10' 
                  : 'hover:text-primary hover:bg-surface-light'
              }`}
            >
              Articles
            </Link>

            {/* Contact */}
            <Link 
              href="/contact" 
              className={`px-2.5 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
                currentPath === '/contact' 
                  ? 'text-primary font-bold bg-primary/10' 
                  : 'hover:text-primary hover:bg-surface-light'
              }`}
            >
              Contact
            </Link>

          </nav>

          {/* Right Action Buttons: Uniform Compact Height (36px), Never Wrap, Perfect Alignment */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            
            {/* Phone Pill - Single Line Always */}
            <a
              href="tel:+9106743500500"
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full text-xs font-semibold text-navy hover:text-primary bg-slate-50 hover:bg-slate-100 border border-slate-200/90 transition-colors whitespace-nowrap shrink-0"
              title="Hospital Appointment Desk: 0674 3 500 500"
            >
              <Phone className="w-3 h-3 text-secondary" />
              <span className="hidden xl:inline">0674 3 500 500</span>
              <span className="xl:hidden">Call Desk</span>
            </a>

            {/* Primary Action Button - Single Line Always, Matching 36px Height */}
            <Link
              href="/appointment"
              className="inline-flex items-center gap-1.5 h-9 px-3.5 sm:px-4 rounded-full text-xs font-bold text-white bg-primary hover:bg-primary-600 shadow-sm hover:shadow transition-all whitespace-nowrap shrink-0"
            >
              <Calendar className="w-3.5 h-3.5 text-accent" />
              <span>Book Appointment</span>
            </Link>

          </div>

          {/* Mobile Right Bar: Fast Book Button & Drawer Toggle */}
          <div className="flex items-center gap-2 lg:hidden shrink-0">
            <Link
              href="/appointment"
              className="h-8 px-3 rounded-full text-xs font-bold bg-primary text-white flex items-center gap-1.5 shadow-sm whitespace-nowrap"
            >
              <Calendar className="w-3 h-3 text-accent" />
              <span>Book</span>
            </Link>
            
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-navy hover:text-primary hover:bg-surface-light focus:outline-none"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-4 pt-3 pb-6 shadow-2xl animate-in fade-in duration-200 max-h-[82vh] overflow-y-auto">
          <div className="space-y-1">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-xl text-xs font-semibold ${
                currentPath === '/' ? 'bg-primary text-white' : 'text-navy hover:bg-surface-light'
              }`}
            >
              Home
            </Link>

            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-xl text-xs font-semibold ${
                currentPath === '/about' ? 'bg-primary text-white' : 'text-navy hover:bg-surface-light'
              }`}
            >
              About Dr. Satyajit Acharya
            </Link>

            <Link
              href="/specialities"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-xl text-xs font-semibold ${
                currentPath === '/specialities' ? 'bg-primary text-white' : 'text-navy hover:bg-surface-light'
              }`}
            >
              Clinical Specialities
            </Link>

            <Link
              href="/conditions"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-xl text-xs font-semibold ${
                currentPath === '/conditions' ? 'bg-primary text-white' : 'text-navy hover:bg-surface-light'
              }`}
            >
              Respiratory Conditions
            </Link>

            <Link
              href="/procedures"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-xl text-xs font-semibold ${
                currentPath === '/procedures' ? 'bg-primary text-white' : 'text-navy hover:bg-surface-light'
              }`}
            >
              Bronchoscopy & Procedures
            </Link>

            <Link
              href="/sleep-medicine"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-xl text-xs font-semibold ${
                currentPath === '/sleep-medicine' ? 'bg-secondary text-white' : 'text-navy hover:bg-surface-light'
              }`}
            >
              Sleep Medicine Center
            </Link>

            <Link
              href="/awards"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-xl text-xs font-semibold ${
                currentPath === '/awards' ? 'bg-primary text-white' : 'text-navy hover:bg-surface-light'
              }`}
            >
              Awards & Honors
            </Link>

            <Link
              href="/blog"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-xl text-xs font-semibold ${
                currentPath.startsWith('/blog') ? 'bg-primary text-white' : 'text-navy hover:bg-surface-light'
              }`}
            >
              Patient Articles
            </Link>

            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-xl text-xs font-semibold ${
                currentPath === '/contact' ? 'bg-primary text-white' : 'text-navy hover:bg-surface-light'
              }`}
            >
              Hospital & Clinic Contact
            </Link>

            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-xs font-medium text-slate-500 hover:text-primary"
            >
              Doctor CMS Portal
            </Link>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col gap-2">
            <Link
              href="/appointment"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center bg-primary text-white font-semibold py-2.5 rounded-xl shadow-sm text-xs flex items-center justify-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5 text-accent" />
              <span>Book Appointment</span>
            </Link>
            
            <a
              href="tel:+9106743500500"
              className="w-full text-center border border-slate-200 text-navy font-semibold py-2 rounded-xl text-xs flex items-center justify-center gap-1.5"
            >
              <Phone className="w-3 h-3 text-secondary" />
              <span>Call Desk: 0674 3 500 500</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
