import Link from 'next/link';
import Logo from '@/components/Logo';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  AlertCircle, 
  ShieldCheck, 
  ChevronRight,
  ExternalLink,
  Activity,
  Heart
} from 'lucide-react';
import { doctorInfo } from '@/lib/data';

export default function Footer() {
  const primaryHospital = doctorInfo.associations[0];
  const clinicListing = doctorInfo.associations[1];

  return (
    <footer className="bg-navy text-slate-300 pt-16 pb-8 border-t-4 border-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-700/60">
          
          {/* Column 1: Doctor Profile */}
          <div className="space-y-4">
            <Link href="/" className="inline-block focus:outline-none">
              <Logo variant="light" size="md" />
            </Link>
            
            <p className="text-xs text-slate-300 leading-relaxed">
              MBBS, DNB (Respiratory Diseases), PDF (Pulmonology, CMC Vellore). Providing specialized care for chronic lung disorders, interventional bronchoscopy, and sleep-disordered breathing in Bhubaneswar, Odisha.
            </p>

            <div className="pt-2">
              <div className="text-xs font-semibold text-white uppercase tracking-wider mb-2">Hospital Affiliation</div>
              <p className="text-xs text-slate-300 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <span>Consultant Pulmonologist at <strong>SUM Ultimate Medicare</strong>, Bhubaneswar.</span>
              </p>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4 border-l-2 border-secondary pl-2.5">
              Clinical Specialities
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/specialities/pulmonology" className="hover:text-accent flex items-center gap-1.5 transition-colors">
                  <ChevronRight className="w-3 h-3 text-secondary" />
                  Pulmonary Medicine
                </Link>
              </li>
              <li>
                <Link href="/specialities/respiratory-medicine" className="hover:text-accent flex items-center gap-1.5 transition-colors">
                  <ChevronRight className="w-3 h-3 text-secondary" />
                  Asthma & Allergy Care
                </Link>
              </li>
              <li>
                <Link href="/specialities/sleep-medicine" className="hover:text-accent flex items-center gap-1.5 transition-colors">
                  <ChevronRight className="w-3 h-3 text-secondary" />
                  Sleep Apnea & Polysomnography
                </Link>
              </li>
              <li>
                <Link href="/procedures/flexible-bronchoscopy" className="hover:text-accent flex items-center gap-1.5 transition-colors">
                  <ChevronRight className="w-3 h-3 text-secondary" />
                  Flexible & Video Bronchoscopy
                </Link>
              </li>
              <li>
                <Link href="/procedures/pleural-aspiration" className="hover:text-accent flex items-center gap-1.5 transition-colors">
                  <ChevronRight className="w-3 h-3 text-secondary" />
                  Pleural Interventions
                </Link>
              </li>
              <li>
                <Link href="/awards" className="hover:text-accent flex items-center gap-1.5 transition-colors">
                  <ChevronRight className="w-3 h-3 text-secondary" />
                  Honors & Research Awards
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-accent flex items-center gap-1.5 transition-colors">
                  <ChevronRight className="w-3 h-3 text-secondary" />
                  Patient Education Articles
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Verified Hospital Desk */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4 border-l-2 border-secondary pl-2.5">
              Hospital Association
            </h4>
            <div className="space-y-3 text-xs">
              <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/80">
                <div className="font-semibold text-white mb-1">
                  {primaryHospital.name}
                </div>
                <p className="text-slate-300 mb-2 leading-relaxed">
                  {primaryHospital.address}
                </p>
                <div className="space-y-1.5 pt-2 border-t border-slate-700 text-slate-200">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-accent shrink-0" />
                    <span>Appt: <a href="tel:+9106743500500" className="hover:text-accent font-semibold">{primaryHospital.phone}</a></span>
                  </div>
                  <div className="flex items-center gap-2 text-rose-300">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>Emergency: {primaryHospital.ambulance}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <Clock className="w-3.5 h-3.5 text-secondary shrink-0" />
                    <span>{primaryHospital.timings}</span>
                  </div>
                </div>
                <div className="mt-3">
                  <a
                    href="https://maps.google.com/?q=SUM+Ultimate+Medicare+Bhubaneswar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-accent hover:underline"
                  >
                    <span>View Hospital on Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Column 4: Independent Clinic Listing & Enquiry */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4 border-l-2 border-secondary pl-2.5">
              Clinic Listing & Enquiry
            </h4>
            <div className="space-y-3 text-xs">
              <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/50">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-white">{clinicListing.name}</span>
                  <span className="text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded">Listing</span>
                </div>
                <p className="text-slate-300 text-xs mt-1 leading-relaxed">
                  {clinicListing.address}
                </p>
                <div className="mt-2 text-slate-200 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-secondary" />
                  <a href="tel:+919321862521" className="hover:text-accent">{clinicListing.phone}</a>
                </div>
                <div className="mt-2 text-[10px] text-amber-200/80 bg-amber-950/40 p-1.5 rounded">
                  * Note: Independent clinic listing pending formal confirmation. Please check prior to visiting.
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/appointment"
                  className="w-full text-center block bg-secondary hover:bg-secondary-600 text-white font-semibold py-2.5 px-4 rounded-xl shadow transition-colors"
                >
                  Book Consultation Enquiry
                </Link>
              </div>
            </div>
          </div>

        </div>

        {/* Medical & Clinical Disclaimer */}
        <div className="py-6 border-b border-slate-700/60 text-[11px] text-slate-400 leading-relaxed">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-200">Medical Information Disclaimer:</strong> The content on this website is published solely for patient education and informational awareness regarding pulmonary diseases and sleep health. It is not intended as a substitute for individualized clinical consultation, medical diagnosis, or treatment. Always consult a qualified physician for any health condition. In cases of acute respiratory distress or emergency, immediately contact the nearest emergency department or call the SUM Ultimate Medicare ambulance service at +91 0674 266 1111.
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <div>
            &copy; {new Date().getFullYear()} Dr. Satyajit Acharya. All rights reserved.
          </div>
          
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-accent transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-accent transition-colors">
              Terms & Conditions
            </Link>
            <Link href="/admin/login" className="hover:text-slate-200 transition-colors">
              Admin CMS
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

