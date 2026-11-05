import Link from 'next/link';
import Image from 'next/image';
import { 
  ShieldCheck, 
  Award, 
  Calendar, 
  CheckCircle2, 
  Activity, 
  Wind, 
  Moon, 
  HeartPulse, 
  ArrowRight, 
  ChevronRight, 
  Phone, 
  MapPin, 
  Stethoscope, 
  Sparkles, 
  Clock, 
  AlertCircle,
  FileText,
  BadgeCheck
} from 'lucide-react';
import DoctorPhotoCard from '@/components/DoctorPhotoCard';
import AppointmentForm from '@/components/AppointmentForm';
import Logo from '@/components/Logo';
import { 
  doctorInfo, 
  awardsData, 
  specialitiesData, 
  conditionsData, 
  proceduresData, 
  blogArticles,
  faqsData
} from '@/lib/data';

export const metadata = {
  title: 'Dr. Satyajit Acharya | Pulmonologist & Chest Specialist in Bhubaneswar',
  description: 'Dr. Satyajit Acharya is a renowned Consultant Pulmonologist & Sleep Medicine Specialist in Bhubaneswar at SUM Ultimate Medicare. MBBS, DNB, PDF (Pulmonology, CMC Vellore).',
};

export default function HomePage() {
  return (
    <div className="bg-white">
      
      {/* =========================================================================
          SECTION 1: HERO
          ========================================================================= */}
      <section className="relative overflow-hidden hero-gradient pt-8 pb-16 lg:py-20 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column: Clinical Title & Introduction */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Speciality Badge & Logo Emblem */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <div className="w-10 h-10 rounded-full p-0.5 bg-gradient-to-tr from-primary via-secondary to-accent shadow-sm shrink-0">
                  <div className="w-full h-full rounded-full overflow-hidden bg-navy-dark ring-1 ring-white/20">
                    <Image
                      src="/images/logo/logo.png"
                      alt="Dr. Satyajit Acharya Logo"
                      width={40}
                      height={40}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs sm:text-sm font-semibold">
                  <Stethoscope className="w-4 h-4" />
                  <span>Pulmonary, Respiratory & Sleep Medicine Specialist</span>
                </div>
              </div>

              {/* Doctor Name & Designation */}
              <div className="space-y-2">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy tracking-tight font-heading leading-tight">
                  Dr. Satyajit Acharya
                </h1>
                <p className="text-sm sm:text-base font-semibold text-secondary flex flex-wrap items-center justify-center lg:justify-start gap-2">
                  <span>MBBS</span>
                  <span className="text-slate-300">•</span>
                  <span>DNB (Respiratory Diseases)</span>
                  <span className="text-slate-300">•</span>
                  <span className="bg-primary/10 text-primary px-2.5 py-0.5 rounded-md text-xs">PDF Pulmonology, CMC Vellore</span>
                </p>
                <p className="text-xs sm:text-sm text-slate-500 font-medium">
                  Consultant Pulmonologist at SUM Ultimate Medicare, Bhubaneswar
                </p>
              </div>

              {/* Headline & Supporting Text */}
              <div className="space-y-3 pt-1">
                <h2 className="text-xl sm:text-2xl font-bold text-primary font-heading">
                  &ldquo;Expert Respiratory Care. A Better Breath for Life.&rdquo;
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  {doctorInfo.supportingText}
                </p>
              </div>

              {/* Key trust bullets */}
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-navy max-w-lg mx-auto lg:mx-0">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />
                  <span>CMC Vellore Trained Pulmonologist</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />
                  <span>Advanced Bronchoscopy & Biopsy</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />
                  <span>Comprehensive Sleep Apnea Clinic</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />
                  <span>SUM Ultimate Medicare Affiliation</span>
                </div>
              </div>

              {/* Hero Action CTAs */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
                <Link
                  href="/appointment"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-600 text-white font-semibold px-6 py-3.5 rounded-xl shadow-lg shadow-primary/20 hover:shadow-xl transition-all text-sm"
                >
                  <Calendar className="w-4 h-4 text-accent" />
                  <span>Book an Appointment</span>
                </Link>

                <Link
                  href="/specialities"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-surface-light text-navy font-semibold px-6 py-3.5 rounded-xl border border-slate-200 shadow-sm hover:border-slate-300 transition-all text-sm"
                >
                  <span>Explore Specialities</span>
                  <ArrowRight className="w-4 h-4 text-secondary" />
                </Link>
              </div>

            </div>

            {/* Right Column: Authentic Doctor Photograph */}
            <div className="lg:col-span-5">
              <DoctorPhotoCard
                imageSrc="/images/doctor/dr-satyajit-acharya-portrait.jpg"
                alt="Dr. Satyajit Acharya - Consultant Pulmonologist at SUM Ultimate Medicare Bhubaneswar"
                priority={true}
              />
            </div>

          </div>
        </div>
      </section>


      {/* =========================================================================
          SECTION 2: PROFESSIONAL CREDENTIALS (VERIFIED)
          ========================================================================= */}
      <section className="py-10 bg-surface-light border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4 card-hover">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <Award className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="text-xs font-bold text-secondary uppercase tracking-wider">Qualifications</div>
                <div className="text-base font-bold text-navy mt-0.5">MBBS & DNB</div>
                <p className="text-xs text-slate-500 mt-1">
                  National Board of Examinations (Respiratory Diseases).
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4 card-hover">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                <ShieldCheck className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <div className="text-xs font-bold text-secondary uppercase tracking-wider">Advanced Fellowship</div>
                <div className="text-base font-bold text-navy mt-0.5">PDF Pulmonology, CMC Vellore</div>
                <p className="text-xs text-slate-500 mt-1">
                  Christian Medical College, Vellore — Premier National Institute.
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4 card-hover">
              <div className="w-12 h-12 rounded-xl bg-accent/40 flex items-center justify-center text-primary shrink-0">
                <BadgeCheck className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="text-xs font-bold text-secondary uppercase tracking-wider">Academic Honors</div>
                <div className="text-base font-bold text-navy mt-0.5">Gold Medalist & Orator</div>
                <p className="text-xs text-slate-500 mt-1">
                  Dr. Hans Kumar Gold Medal, Torrent Young Scholar Best Orator.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* =========================================================================
          SECTION 3: ABOUT THE DOCTOR
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Authentic Clinical Image with Stethoscope */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-100 bg-slate-50 aspect-[4/5] sm:aspect-square lg:aspect-[4/5]">
                <Image
                  src="/images/doctor/dr-satyajit-acharya-clinical.jpg"
                  alt="Dr. Satyajit Acharya examining patients at SUM Ultimate Medicare"
                  fill
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-30"></div>
                
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-slate-100">
                  <div className="text-xs font-bold text-secondary">Clinical Focus</div>
                  <div className="text-sm font-bold text-navy">Interventional Pulmonology & Sleep Medicine</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">SUM Ultimate Medicare, Bhubaneswar</div>
                </div>
              </div>
            </div>

            {/* Profile Overview Text */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                  About Dr. Satyajit Acharya
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-navy font-heading">
                  Dedicated Respiratory Care with Clinical Rigor and Compassion
                </h2>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                <p>
                  <strong>Dr. Satyajit Acharya</strong> is an accomplished pulmonary and sleep medicine specialist based in Bhubaneswar, Odisha. Following his foundational medical training and DNB in Respiratory Diseases, he completed his prestigious <strong>Post-Doctoral Fellowship (PDF) in Pulmonology at the Christian Medical College (CMC), Vellore</strong>—one of India&apos;s foremost centers of medical excellence.
                </p>
                <p>
                  Currently serving as a Consultant Pulmonologist at <strong>SUM Ultimate Medicare</strong>, Dr. Acharya specializes in the early diagnosis and long-term management of complex pulmonary conditions—including refractory bronchial asthma, Chronic Obstructive Pulmonary Disease (COPD), Interstitial Lung Diseases (ILD), and sleep-disordered breathing.
                </p>
                <p>
                  His clinical practice is distinguished by an evidence-based approach, high-precision bronchoscopic interventions, patient education on inhaler compliance, and comprehensive sleep apnea diagnostics.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-primary font-bold text-sm hover:text-secondary group transition-colors"
                >
                  <span>Read Full Biography & Academic Journey</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <span className="text-slate-300 hidden sm:inline">|</span>
                <Link
                  href="/awards"
                  className="text-xs font-semibold text-secondary hover:underline"
                >
                  View Research Awards (5 Honors) &rarr;
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* =========================================================================
          SECTION 4: SPECIALITIES
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-surface-light border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-secondary bg-secondary/10 px-3 py-1 rounded-full">
              Clinical Disciplines
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy font-heading">
              Comprehensive Pulmonary & Respiratory Specialities
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Personalized medical therapies and procedural interventions grounded in the latest global clinical guidelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {specialitiesData.map((spec) => (
              <div 
                key={spec.slug}
                className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm card-hover flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-primary/5 text-primary flex items-center justify-center mb-4">
                    <Activity className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="text-lg font-bold text-navy font-heading mb-2">
                    {spec.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                    {spec.shortDesc}
                  </p>
                  
                  <div className="space-y-1.5 pt-2 border-t border-slate-100 mb-5">
                    {spec.highlights.map((h, i) => (
                      <div key={i} className="text-xs text-slate-600 flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-secondary shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href={spec.slug === 'sleep-medicine' ? '/sleep-medicine' : `/specialities/${spec.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-secondary group transition-colors pt-2 border-t border-slate-100"
                >
                  <span>Learn More</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/specialities"
              className="inline-flex items-center gap-2 text-xs font-bold text-primary hover:text-secondary px-5 py-2.5 rounded-xl border border-primary/20 hover:bg-white transition"
            >
              <span>Explore All Specialities in Detail</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>
      </section>


      {/* =========================================================================
          SECTION 5: CONDITIONS WE ADDRESS
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                Patient Conditions
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-navy font-heading">
                Respiratory Conditions Diagnosed & Managed
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Accurate differential diagnosis and individualized management plans for common to complex thoracic diseases.
              </p>
            </div>
            <Link
              href="/conditions"
              className="inline-flex items-center gap-2 text-xs font-bold text-secondary hover:text-primary shrink-0"
            >
              <span>View All 9 Respiratory Conditions</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {conditionsData.slice(0, 8).map((cond) => (
              <Link
                key={cond.slug}
                href={`/conditions/${cond.slug}`}
                className="bg-surface-light rounded-2xl p-5 border border-slate-200/70 hover:border-secondary/40 card-hover group flex flex-col justify-between"
              >
                <div>
                  <div className="text-[10px] font-bold text-secondary uppercase tracking-wider mb-1">
                    {cond.severity}
                  </div>
                  <h3 className="text-base font-bold text-navy font-heading group-hover:text-primary transition-colors mb-2">
                    {cond.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 mb-4">
                    {cond.shortDesc}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs font-semibold text-primary group-hover:text-secondary">
                  <span>Symptoms & Care</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>


      {/* =========================================================================
          SECTION 6: ADVANCED PROCEDURES
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-secondary bg-secondary/10 px-3 py-1 rounded-full">
              Interventional & Diagnostic Pulmonology
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy font-heading">
              Advanced Bronchoscopic & Thoracic Procedures
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Minimally invasive endobronchial and pleural interventions carried out with state-of-the-art video endoscopy and bedside ultrasound.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {proceduresData.map((proc) => (
              <div 
                key={proc.slug}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm card-hover flex flex-col justify-between"
              >
                <div>
                  <div className="text-[10px] font-bold text-secondary uppercase tracking-wider bg-secondary/5 px-2 py-0.5 rounded inline-block mb-3">
                    {proc.category}
                  </div>
                  <h3 className="text-lg font-bold text-navy font-heading mb-2">
                    {proc.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                    {proc.shortDesc}
                  </p>
                  
                  <div className="bg-surface-light p-3 rounded-xl border border-slate-100 text-xs text-slate-600 mb-4">
                    <strong className="text-navy block mb-1">Key Advantage:</strong>
                    {proc.advantages[0]}
                  </div>
                </div>

                <Link
                  href={`/procedures/${proc.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-secondary group pt-3 border-t border-slate-100"
                >
                  <span>Procedure Guide & Preparation</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center text-xs text-slate-500">
            * All invasive procedures are conducted in dedicated endoscopy suites with comprehensive conscious sedation monitoring.
          </div>

        </div>
      </section>


      {/* =========================================================================
          SECTION 7: SLEEP MEDICINE (DEDICATED SECTION)
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-primary text-white relative overflow-hidden">
        {/* Subtle decorative background ring */}
        <div className="absolute -right-24 -bottom-24 w-96 h-96 rounded-full bg-secondary/20 blur-3xl pointer-events-none"></div>
        <div className="absolute -left-24 -top-24 w-96 h-96 rounded-full bg-accent/10 blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-white text-xs font-bold">
                <Moon className="w-4 h-4 text-accent" />
                <span>Sleep Disorders & Polysomnography Center</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-heading leading-tight">
                Don&apos;t Let Snoring & Sleep Apnea Steal Your Heart and Brain Health
              </h2>

              <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                Obstructive Sleep Apnea (OSA) is not just loud snoring; it causes nocturnal drops in oxygen, morning fatigue, and increases the risk of resistant hypertension, cardiac arrhythmias, and daytime road accidents.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-100 pt-2">
                <div className="bg-primary-600/70 p-3 rounded-xl border border-primary-400/30">
                  <div className="font-bold text-accent mb-0.5">Overnight Polysomnography</div>
                  <p className="text-slate-300">Level 1 & Level 3 diagnostic sleep study analysis for breathing pauses.</p>
                </div>
                <div className="bg-primary-600/70 p-3 rounded-xl border border-primary-400/30">
                  <div className="font-bold text-accent mb-0.5">CPAP / BiPAP Titration</div>
                  <p className="text-slate-300">Personalized positive airway pressure therapy mask fitting and monitoring.</p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/sleep-medicine"
                  className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary-600 text-white font-semibold px-5 py-3 rounded-xl shadow transition text-sm"
                >
                  <span>Explore Sleep Medicine Clinic</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/appointment"
                  className="inline-flex items-center gap-2 text-accent hover:text-white text-xs font-semibold"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Enquire for Sleep Study Consultation &rarr;</span>
                </Link>
              </div>
            </div>

            {/* Quick Sleep Apnea Screener Card */}
            <div className="lg:col-span-5 bg-white text-navy p-6 sm:p-7 rounded-3xl shadow-2xl border border-slate-100">
              <div className="flex items-center gap-2 text-secondary font-bold text-xs uppercase tracking-wider mb-2">
                <Sparkles className="w-4 h-4" />
                <span>Sleep Apnea Risk Checklist</span>
              </div>
              <h3 className="text-lg font-bold font-heading mb-3 text-primary">
                Do You Experience Any of These?
              </h3>
              
              <ul className="space-y-2.5 text-xs text-slate-700 mb-5">
                <li className="flex items-start gap-2">
                  <div className="w-4 h-4 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">!</div>
                  <span>Loud, chronic snoring that disturbs your partner.</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-4 h-4 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">!</div>
                  <span>Gasping, choking, or witnessed pauses in breathing at night.</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-4 h-4 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">!</div>
                  <span>Severe morning headaches and dry mouth upon waking.</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-4 h-4 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">!</div>
                  <span>Excessive daytime sleepiness while working or driving.</span>
                </li>
              </ul>

              <Link
                href="/sleep-medicine#screener"
                className="w-full text-center block bg-surface-light hover:bg-slate-100 text-primary font-bold py-2.5 rounded-xl border border-slate-200 text-xs transition"
              >
                Take the Epworth Sleepiness Screener &rarr;
              </Link>
            </div>

          </div>
        </div>
      </section>


      {/* =========================================================================
          SECTION 8: AWARDS AND RECOGNITION (VERIFIED TIMELINE)
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-secondary bg-secondary/10 px-3 py-1 rounded-full">
              Academic & Research Distinctions
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy font-heading">
              Awards and Honors in Pulmonary Medicine
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Verified recognitions earned across state and national medical congresses for research presentation and clinical excellence.
            </p>
          </div>

          <div className="relative border-l-2 border-secondary/30 ml-4 md:ml-32 space-y-8">
            {awardsData.map((award, idx) => (
              <div key={idx} className="relative pl-6 sm:pl-8 group">
                {/* Timeline node */}
                <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-white border-2 border-secondary group-hover:bg-secondary group-hover:scale-125 transition-all"></div>
                
                {/* Year Pill */}
                <div className="md:absolute md:-left-28 md:top-0 mb-1 md:mb-0">
                  <span className="inline-block bg-primary text-white text-xs font-bold px-2.5 py-0.5 rounded-md">
                    {award.year}
                  </span>
                </div>

                <div className="bg-surface-light p-5 rounded-2xl border border-slate-200/70 card-hover">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <h3 className="text-base font-bold text-navy font-heading">
                      {award.title}
                    </h3>
                    <span className="text-[11px] font-semibold text-secondary bg-secondary/10 px-2 py-0.5 rounded">
                      {award.institution}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-primary mb-2">
                    {award.category}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {award.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/awards"
              className="text-xs font-bold text-secondary hover:text-primary transition"
            >
              View Detailed Awards & Presentation Archives &rarr;
            </Link>
          </div>

        </div>
      </section>


      {/* =========================================================================
          SECTION 9: PATIENT EDUCATION (SELECTED ARTICLES)
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-surface-light border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                Patient Resources
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-navy font-heading">
                Doctor-Authored Articles & Respiratory Guides
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Empowering patients and families with clear, scientifically validated explanations about lung and sleep health.
              </p>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs font-bold text-primary hover:text-secondary shrink-0"
            >
              <span>Explore All Articles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogArticles.map((article) => (
              <article 
                key={article.slug}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm card-hover flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 mb-3">
                    <span className="font-semibold text-secondary uppercase">{article.category}</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="text-base font-bold text-navy font-heading line-clamp-2 mb-2">
                    {article.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 mb-4">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">{article.date}</span>
                  <Link
                    href={`/blog/${article.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-secondary"
                  >
                    <span>Read Article</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>


      {/* =========================================================================
          SECTION 10: APPOINTMENT CTA
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-white" id="book-appointment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-secondary bg-secondary/10 px-3 py-1 rounded-full">
                Consultation Enquiries
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy font-heading leading-tight">
                Schedule Your Pulmonary or Sleep Evaluation
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Whether you are experiencing a chronic cough, breathlessness, wheezing, or nighttime sleep issues, an accurate diagnosis is the first step toward effective relief.
              </p>

              <div className="space-y-3 pt-2 text-xs">
                <div className="p-4 rounded-2xl bg-surface-light border border-slate-200/80">
                  <div className="font-bold text-primary text-sm mb-1">
                    SUM Ultimate Medicare (Primary Hospital)
                  </div>
                  <p className="text-slate-600">
                    K-8, Kalinga Nagar, Ghatikia, Bhubaneswar – 751003
                  </p>
                  <p className="text-secondary font-semibold mt-1">
                    Appointment Desk: +91 0674 3 500 500
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-surface-light border border-slate-200/80">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-primary text-sm">Respitronics Chest Clinic</span>
                    <span className="text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-semibold">
                      Evening Consultations
                    </span>
                  </div>
                  <p className="text-slate-600 mt-1">
                    HIG 95, Lane 4, Dharma Vihar, Khandagiri, Bhubaneswar
                  </p>
                  <p className="text-secondary font-semibold mt-1">
                    Listed Contact: +91 93218 62521
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-500">
                <ShieldCheck className="w-4 h-4 text-secondary" />
                <span>Patient privacy and clinical confidentiality strictly preserved.</span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <AppointmentForm />
            </div>

          </div>
        </div>
      </section>


      {/* =========================================================================
          SECTION 11: FREQUENTLY ASKED QUESTIONS
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-surface-light border-t border-slate-200/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-secondary">
              Common Enquiries
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy font-heading">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Clear answers regarding appointment booking, hospital OPD hours, and pulmonary diagnostics.
            </p>
          </div>

          <div className="space-y-4">
            {faqsData.map((faq, i) => (
              <details 
                key={i}
                className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm group"
              >
                <summary className="font-bold text-sm sm:text-base text-navy font-heading cursor-pointer flex items-center justify-between list-none">
                  <span>{faq.question}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-open:rotate-90 transition-transform" />
                </summary>
                <div className="mt-3 pt-3 border-t border-slate-100 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}

