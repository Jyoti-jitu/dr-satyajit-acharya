import Image from 'next/image';
import Link from 'next/link';
import { 
  ShieldCheck, 
  Award, 
  GraduationCap, 
  CheckCircle2, 
  Calendar, 
  FileText, 
  Building, 
  HeartHandshake, 
  ArrowRight,
  BookOpen
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { doctorInfo, awardsData } from '@/lib/data';

export const metadata = {
  title: 'About Dr. Satyajit Acharya | Qualifications, Fellowship & Biography',
  description: 'Learn about Dr. Satyajit Acharya, MBBS, DNB (Respiratory Diseases), PDF (Pulmonology, CMC Vellore). Clinical expertise, academic honors, and association with SUM Ultimate Medicare, Bhubaneswar.',
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Top Banner & Breadcrumbs */}
      <div className="bg-surface-light border-b border-slate-200/60 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'About Dr. Satyajit Acharya' }]} />
          <h1 className="text-2xl sm:text-4xl font-extrabold text-navy font-heading mt-2">
            Dr. Satyajit Acharya
          </h1>
          <p className="text-xs sm:text-sm text-secondary font-semibold mt-1">
            MBBS, DNB (Respiratory Diseases), PDF (Pulmonology, CMC Vellore)
          </p>
        </div>
      </div>

      {/* Main Biography Section */}
      <section className="py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Photo & Fast Facts */}
            <div className="lg:col-span-5 space-y-6">
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-xl border border-slate-100 bg-slate-100">
                <Image
                  src="/images/doctor/dr-satyajit-acharya-portrait.jpg"
                  alt="Dr. Satyajit Acharya portrait"
                  fill
                  priority
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-30"></div>
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3.5 rounded-xl shadow-md border border-slate-100 text-xs">
                  <div className="font-bold text-navy">Dr. Satyajit Acharya</div>
                  <div className="text-[11px] text-slate-500">Consultant Pulmonologist & Sleep Specialist</div>
                </div>
              </div>

              {/* Public awareness snapshot */}
              <div className="p-4 rounded-2xl bg-surface-light border border-slate-200/70 space-y-3">
                <div className="text-xs font-bold text-primary flex items-center gap-2">
                  <HeartHandshake className="w-4 h-4 text-secondary" />
                  <span>Public Health & Education</span>
                </div>
                <div className="relative aspect-video rounded-xl overflow-hidden border border-slate-200">
                  <Image
                    src="/images/doctor/dr-satyajit-acharya-presentation.jpg"
                    alt="Dr. Satyajit Acharya health awareness presentation"
                    fill
                    className="object-cover object-center"
                  />
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Active in respiratory awareness programs, COPD education, and tobacco cessation advocacy in Odisha.
                </p>
              </div>

              {/* Hospital Credentials Box */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm space-y-2 text-xs">
                <div className="font-bold text-navy text-sm">Hospital Practice Location</div>
                <div className="font-semibold text-primary">SUM Ultimate Medicare</div>
                <p className="text-slate-600">
                  K-8, Kalinga Nagar, Ghatikia, Bhubaneswar – 751003, Odisha
                </p>
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-slate-500">
                  <span>OPD Schedule:</span>
                  <span className="font-semibold text-navy">Mon–Sat (10 AM – 4 PM)</span>
                </div>
              </div>
            </div>

            {/* Right Detailed Narrative */}
            <div className="lg:col-span-7 space-y-8">
              
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                  Professional Profile
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-navy font-heading">
                  A Commitment to Scientific Pulmonology & Personalized Healing
                </h2>
                <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
                  <p>
                    <strong>Dr. Satyajit Acharya</strong> is a dedicated Pulmonary, Respiratory, and Sleep Medicine specialist practicing in Bhubaneswar. He combines deep clinical acumen with advanced procedural training to deliver comprehensive respiratory care to patients from across Odisha and Eastern India.
                  </p>
                  <p>
                    After completing his MBBS and earning his Diplomate of National Board (DNB) in Respiratory Diseases, Dr. Acharya underwent rigorous subspecialty training to attain a <strong>Post-Doctoral Fellowship (PDF) in Pulmonology at the Christian Medical College (CMC), Vellore</strong>. CMC Vellore&apos;s pulmonology division is internationally acclaimed for its interventional pulmonology programs, complex interstitial lung disease clinics, and structured sleep laboratories.
                  </p>
                  <p>
                    At SUM Ultimate Medicare, Dr. Acharya manages both outpatient clinics and high-acuity pulmonary inpatients, offering modern bronchoscopic diagnostics, pleuroscopy, endobronchial sampling, and long-term respiratory disease rehabilitation.
                  </p>
                </div>
              </div>

              {/* Academic Qualifications List */}
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-navy font-heading flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-secondary" />
                  <span>Academic Qualifications & Training</span>
                </h3>
                
                <div className="space-y-2.5">
                  <div className="p-4 rounded-xl bg-surface-light border border-slate-200/60">
                    <div className="font-bold text-navy text-sm">Post-Doctoral Fellowship (PDF) in Pulmonology</div>
                    <div className="text-xs font-semibold text-secondary">Christian Medical College (CMC), Vellore</div>
                    <p className="text-xs text-slate-500 mt-1">
                      Advanced post-doctoral clinical fellowship in adult pulmonology, bronchoscopic interventions, thoracic ultrasound, and clinical sleep medicine.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-surface-light border border-slate-200/60">
                    <div className="font-bold text-navy text-sm">DNB (Respiratory Diseases)</div>
                    <div className="text-xs font-semibold text-secondary">National Board of Examinations, New Delhi</div>
                    <p className="text-xs text-slate-500 mt-1">
                      Specialist credentialing in the diagnosis, medical management, and critical care of respiratory tract illnesses.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-surface-light border border-slate-200/60">
                    <div className="font-bold text-navy text-sm">MBBS (Bachelor of Medicine & Bachelor of Surgery)</div>
                    <div className="text-xs font-semibold text-slate-500">Comprehensive Undergraduate Medical Training</div>
                  </div>
                </div>
              </div>

              {/* Clinical Expertise Pillars */}
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-navy font-heading flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-secondary" />
                  <span>Core Clinical Competencies</span>
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl border border-slate-200/70 bg-white">
                    <strong className="text-navy block mb-1">Airway & Chronic Diseases:</strong>
                    Severe bronchial asthma phenotyping, COPD exacerbation prevention, and bronchiectasis care.
                  </div>
                  <div className="p-3 rounded-xl border border-slate-200/70 bg-white">
                    <strong className="text-navy block mb-1">Interventional Pulmonology:</strong>
                    Flexible video bronchoscopy, bronchoalveolar lavage (BAL), endobronchial biopsy, and foreign body removal.
                  </div>
                  <div className="p-3 rounded-xl border border-slate-200/70 bg-white">
                    <strong className="text-navy block mb-1">Pleural Procedures:</strong>
                    Bedside thoracic ultrasound, diagnostic thoracentesis, intercostal drainage, and closed pleural biopsy.
                  </div>
                  <div className="p-3 rounded-xl border border-slate-200/70 bg-white">
                    <strong className="text-navy block mb-1">Sleep Medicine:</strong>
                    Polysomnography (sleep study) interpretation, Obstructive Sleep Apnea diagnosis, and CPAP/BiPAP titration.
                  </div>
                </div>
              </div>

              {/* Awards Summary on About */}
              <div className="p-6 rounded-2xl bg-primary text-white space-y-4">
                <div className="flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-wider">
                  <Award className="w-4 h-4" />
                  <span>Key Awards & Distinctions</span>
                </div>
                <h3 className="text-xl font-bold font-heading">
                  Recognized for Scientific Research & Academic Excellence
                </h3>
                <ul className="space-y-2 text-xs text-slate-200">
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-accent">2019:</span>
                    <span>Dr. Hans Kumar Gold Medal for Best Research Award at RASPULMOCON.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-accent">2019:</span>
                    <span>First Place, Postgraduate Oral Paper Presentation at RASPULMOCON.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-accent">2018:</span>
                    <span>Best Orator Award, Torrent Young Scholar Award National Forum.</span>
                  </li>
                </ul>
                <div className="pt-2">
                  <Link
                    href="/awards"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                  >
                    <span>View all awards and paper presentations &rarr;</span>
                  </Link>
                </div>
              </div>

              {/* Bottom CTA */}
              <div className="pt-4 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/appointment"
                  className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-600 text-white font-semibold px-6 py-3 rounded-xl shadow text-xs sm:text-sm"
                >
                  <Calendar className="w-4 h-4 text-accent" />
                  <span>Book a Consultation with Dr. Acharya</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 border border-slate-200 hover:bg-surface-light text-navy font-semibold px-6 py-3 rounded-xl text-xs sm:text-sm"
                >
                  <span>Clinic & Hospital Details</span>
                </Link>
              </div>

            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

