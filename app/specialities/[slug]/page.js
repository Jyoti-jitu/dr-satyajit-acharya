import { notFound } from 'next/navigation';
import Link from 'next/link';
import { 
  Activity, 
  CheckCircle2, 
  Calendar, 
  ArrowRight, 
  ShieldCheck, 
  AlertCircle,
  HelpCircle,
  FileText
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { specialitiesData, blogArticles, faqsData } from '@/lib/data';

export async function generateStaticParams() {
  return specialitiesData.map((s) => ({
    slug: s.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const spec = specialitiesData.find((s) => s.slug === slug);
  if (!spec) return { title: 'Speciality Not Found' };
  
  return {
    title: `${spec.title} | Dr. Satyajit Acharya Bhubaneswar`,
    description: spec.shortDesc,
  };
}

export default async function SpecialityDetailPage({ params }) {
  const { slug } = await params;
  const spec = specialitiesData.find((s) => s.slug === slug);

  if (!spec) {
    notFound();
  }

  // Related articles
  const relatedArticles = blogArticles.slice(0, 2);

  return (
    <div className="bg-white">
      {/* Top Header */}
      <div className="bg-surface-light border-b border-slate-200/60 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Specialities', href: '/specialities' },
              { label: spec.title }
            ]}
          />
          <div className="mt-3 flex items-center gap-2 text-xs font-bold text-secondary uppercase tracking-wider">
            <Activity className="w-4 h-4" />
            <span>Clinical Department</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-navy font-heading mt-1">
            {spec.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-3xl leading-relaxed">
            {spec.shortDesc}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Content Column */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* Medical Explanation */}
            <div className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-navy font-heading border-b border-slate-100 pb-3">
                Overview & Medical Explanation
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {spec.fullDesc}
              </p>
            </div>

            {/* Common Symptoms or Indications */}
            <div className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-navy font-heading border-b border-slate-100 pb-3">
                Common Symptoms & Clinical Indications
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {spec.indications.map((ind, i) => (
                  <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-surface-light border border-slate-200/70 text-xs text-navy">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                    <span>{ind}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Diagnostic Approach */}
            <div className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-navy font-heading border-b border-slate-100 pb-3">
                Our Diagnostic Approach
              </h2>
              <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm text-xs sm:text-sm text-slate-700 leading-relaxed space-y-2">
                <p>{spec.approach}</p>
                <p className="text-xs text-slate-500 italic">
                  All diagnostic plans are tailored after physical auscultation, comprehensive history review, and necessary physiological testing.
                </p>
              </div>
            </div>

            {/* Available Treatment Approaches */}
            <div className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-navy font-heading border-b border-slate-100 pb-3">
                Evidence-Based Treatment Modalities
              </h2>
              <div className="space-y-2.5">
                {spec.highlights.map((h, i) => (
                  <div key={i} className="p-3.5 rounded-xl border border-slate-100 bg-surface-light/50 flex items-center gap-3 text-xs sm:text-sm text-navy">
                    <div className="w-6 h-6 rounded-full bg-secondary/10 text-secondary flex items-center justify-center font-bold text-xs shrink-0">
                      {i + 1}
                    </div>
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* When to Consult a Specialist */}
            <div className="p-6 rounded-2xl bg-amber-50/70 border border-amber-200/70 space-y-2 text-xs sm:text-sm">
              <div className="flex items-center gap-2 font-bold text-amber-900">
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
                <span>When to Consult Dr. Satyajit Acharya</span>
              </div>
              <p className="text-amber-800 leading-relaxed">
                If respiratory symptoms persist beyond 3 weeks, interfere with nighttime sleep, cause exertional shortness of breath, or fail to respond to routine primary medical therapies, an in-depth pulmonary evaluation is recommended.
              </p>
            </div>

            {/* Medical FAQs for this speciality */}
            <div className="space-y-4 pt-4 border-t border-slate-100">
              <h2 className="text-xl sm:text-2xl font-bold text-navy font-heading flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-secondary" />
                <span>Frequently Asked Questions</span>
              </h2>
              <div className="space-y-3">
                {faqsData.slice(0, 3).map((f, i) => (
                  <div key={i} className="p-4 rounded-xl border border-slate-200/80 bg-white">
                    <div className="font-bold text-xs sm:text-sm text-navy mb-1.5">{f.question}</div>
                    <div className="text-xs text-slate-600 leading-relaxed">{f.answer}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Related Patient Articles */}
            <div className="space-y-4 pt-4 border-t border-slate-100">
              <h2 className="text-lg font-bold text-navy font-heading flex items-center gap-2">
                <FileText className="w-4 h-4 text-secondary" />
                <span>Related Patient Education Guides</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedArticles.map((art) => (
                  <Link
                    key={art.slug}
                    href={`/blog/${art.slug}`}
                    className="p-4 rounded-xl border border-slate-200/70 bg-surface-light hover:border-secondary transition-colors"
                  >
                    <div className="text-[10px] font-bold text-secondary uppercase">{art.category}</div>
                    <div className="font-bold text-xs sm:text-sm text-navy mt-1 line-clamp-1">{art.title}</div>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">{art.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>

          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            {/* Quick appointment box */}
            <div className="bg-primary text-white p-6 rounded-3xl shadow-lg space-y-4">
              <span className="text-[10px] font-bold uppercase tracking-wider bg-secondary px-2.5 py-0.5 rounded-full inline-block">
                Consultation Enquiries
              </span>
              <h3 className="text-lg font-bold font-heading">
                Consult Dr. Satyajit Acharya
              </h3>
              <p className="text-xs text-slate-200 leading-relaxed">
                Consultations available at SUM Ultimate Medicare, Bhubaneswar for detailed pulmonary evaluations.
              </p>
              
              <div className="pt-2">
                <Link
                  href="/appointment"
                  className="w-full text-center block bg-secondary hover:bg-secondary-600 text-white font-bold text-xs py-3 rounded-xl shadow transition"
                >
                  Book an Appointment
                </Link>
              </div>

              <div className="pt-2 text-[11px] text-slate-300 border-t border-primary-600">
                Hospital Desk: <a href="tel:+9106743500500" className="text-accent font-semibold hover:underline">+91 0674 3 500 500</a>
              </div>
            </div>

            {/* Other Specialities Menu */}
            <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm space-y-3">
              <div className="text-xs font-bold text-navy uppercase tracking-wider">
                Other Specialities
              </div>
              <ul className="space-y-1.5 text-xs">
                {specialitiesData.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={s.slug === 'sleep-medicine' ? '/sleep-medicine' : `/specialities/${s.slug}`}
                      className={`block px-3 py-2 rounded-lg transition-colors ${
                        s.slug === spec.slug
                          ? 'bg-secondary/10 text-secondary font-bold'
                          : 'text-slate-600 hover:bg-surface-light hover:text-navy'
                      }`}
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

