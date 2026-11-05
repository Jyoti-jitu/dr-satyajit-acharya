import { notFound } from 'next/navigation';
import Link from 'next/link';
import { 
  Activity, 
  CheckCircle2, 
  Calendar, 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  HelpCircle,
  FileText,
  AlertCircle
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { proceduresData, blogArticles, faqsData } from '@/lib/data';

export async function generateStaticParams() {
  return proceduresData.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const proc = proceduresData.find((p) => p.slug === slug);
  if (!proc) return { title: 'Procedure Not Found' };
  
  return {
    title: `${proc.title} in Bhubaneswar | Dr. Satyajit Acharya`,
    description: proc.shortDesc,
  };
}

export default async function ProcedureDetailPage({ params }) {
  const { slug } = await params;
  const proc = proceduresData.find((p) => p.slug === slug);

  if (!proc) {
    notFound();
  }

  // Schema markup for MedicalProcedure
  const procedureSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: proc.title,
    description: proc.shortDesc,
    procedureType: 'Diagnostic and Interventional',
    howPerformed: proc.whatToExpect
  };

  const relatedArticles = blogArticles.slice(0, 2);

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(procedureSchema) }}
      />

      {/* Header */}
      <div className="bg-surface-light border-b border-slate-200/60 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Procedures', href: '/procedures' },
              { label: proc.title }
            ]}
          />
          <div className="mt-3 flex items-center gap-2 text-xs font-bold text-secondary uppercase tracking-wider">
            <Activity className="w-4 h-4" />
            <span>Interventional Pulmonology</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-navy font-heading mt-1">
            {proc.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-3xl leading-relaxed">
            {proc.shortDesc}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Column */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* Indications */}
            <div className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-navy font-heading border-b border-slate-100 pb-3">
                Clinical Indications
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {proc.indications.map((ind, i) => (
                  <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-surface-light border border-slate-200/70 text-xs text-navy">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                    <span>{ind}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* What to Expect */}
            <div className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-navy font-heading border-b border-slate-100 pb-3">
                What to Expect During the Procedure
              </h2>
              <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm text-xs sm:text-sm text-slate-700 leading-relaxed space-y-3">
                <p>{proc.whatToExpect}</p>
                <div className="flex items-center gap-2 text-secondary font-semibold text-xs">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Conducted under certified conscious sedation protocols.</span>
                </div>
              </div>
            </div>

            {/* Clinical Advantages */}
            <div className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-navy font-heading border-b border-slate-100 pb-3">
                Key Advantages & Safety
              </h2>
              <div className="space-y-2.5">
                {proc.advantages.map((adv, i) => (
                  <div key={i} className="p-3.5 rounded-xl border border-slate-100 bg-surface-light flex items-center gap-3 text-xs sm:text-sm text-navy">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />
                    <span>{adv}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Post-Procedure Care */}
            <div className="p-6 rounded-2xl bg-surface-light border border-slate-200/70 space-y-3 text-xs sm:text-sm">
              <div className="flex items-center gap-2 font-bold text-primary">
                <Clock className="w-5 h-5 text-secondary" />
                <span>Post-Procedure Recovery & Aftercare</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                {proc.postProcedure}
              </p>
            </div>

            {/* Medical FAQs */}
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

          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-primary text-white p-6 rounded-3xl shadow-lg space-y-4">
              <span className="text-[10px] font-bold uppercase tracking-wider bg-secondary px-2.5 py-0.5 rounded-full inline-block">
                Intervention Suite
              </span>
              <h3 className="text-lg font-bold font-heading">
                Schedule a Procedural Consultation
              </h3>
              <p className="text-xs text-slate-200 leading-relaxed">
                Procedures are scheduled after a complete pre-procedural clinical assessment and coagulation review.
              </p>
              
              <div className="pt-2">
                <Link
                  href="/appointment"
                  className="w-full text-center block bg-secondary hover:bg-secondary-600 text-white font-bold text-xs py-3 rounded-xl shadow transition"
                >
                  Book Pre-Procedure Consultation
                </Link>
              </div>

              <div className="pt-2 text-[11px] text-slate-300 border-t border-primary-600">
                Hospital Desk: <a href="tel:+9106743500500" className="text-accent font-semibold hover:underline">+91 0674 3 500 500</a>
              </div>
            </div>

            {/* Other Procedures */}
            <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm space-y-3">
              <div className="text-xs font-bold text-navy uppercase tracking-wider">
                All Procedures
              </div>
              <ul className="space-y-1.5 text-xs">
                {proceduresData.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/procedures/${p.slug}`}
                      className={`block px-3 py-2 rounded-lg transition-colors ${
                        p.slug === proc.slug
                          ? 'bg-secondary/10 text-secondary font-bold'
                          : 'text-slate-600 hover:bg-surface-light hover:text-navy'
                      }`}
                    >
                      {p.title}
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

