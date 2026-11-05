import { notFound } from 'next/navigation';
import Link from 'next/link';
import { 
  Activity, 
  CheckCircle2, 
  Calendar, 
  ArrowRight, 
  AlertCircle, 
  HelpCircle,
  FileText,
  ShieldCheck,
  Stethoscope
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { conditionsData, blogArticles, faqsData } from '@/lib/data';

export async function generateStaticParams() {
  return conditionsData.map((c) => ({
    slug: c.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const cond = conditionsData.find((c) => c.slug === slug);
  if (!cond) return { title: 'Condition Not Found' };
  
  return {
    title: `${cond.title} - Symptoms, Diagnosis & Treatment | Dr. Satyajit Acharya`,
    description: cond.shortDesc,
  };
}

export default async function ConditionDetailPage({ params }) {
  const { slug } = await params;
  const cond = conditionsData.find((c) => c.slug === slug);

  if (!cond) {
    notFound();
  }

  // Schema markup for MedicalCondition
  const conditionSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalCondition',
    name: cond.title,
    description: cond.shortDesc,
    signOrSymptom: cond.symptoms.map(s => ({
      '@type': 'MedicalSignOrSymptom',
      name: s
    })),
    possibleTreatment: cond.treatments.map(t => ({
      '@type': 'MedicalTherapy',
      name: t
    }))
  };

  const relatedArticles = blogArticles.slice(0, 2);

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(conditionSchema) }}
      />

      {/* Header */}
      <div className="bg-surface-light border-b border-slate-200/60 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Conditions', href: '/conditions' },
              { label: cond.title }
            ]}
          />
          <div className="mt-3 flex items-center gap-2 text-xs font-bold text-secondary uppercase tracking-wider">
            <Stethoscope className="w-4 h-4" />
            <span>Respiratory Condition Guide</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-navy font-heading mt-1">
            {cond.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-3xl leading-relaxed">
            {cond.shortDesc}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Content Column */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* Symptoms & Warning Signs */}
            <div className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-navy font-heading border-b border-slate-100 pb-3">
                Key Symptoms & Warning Signs
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {cond.symptoms.map((sym, i) => (
                  <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-surface-light border border-slate-200/70 text-xs text-navy">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                    <span>{sym}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Diagnostic Approach */}
            <div className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-navy font-heading border-b border-slate-100 pb-3">
                Diagnostic Evaluation
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
                Accurate diagnosis ensures that treatment targets the exact biological pathway of the disease rather than simply masking symptoms.
              </p>
              <div className="space-y-2.5">
                {cond.diagnosis.map((diag, i) => (
                  <div key={i} className="p-3 rounded-xl bg-white border border-slate-200/80 flex items-center gap-3 text-xs sm:text-sm text-navy shadow-sm">
                    <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs shrink-0">
                      {i + 1}
                    </div>
                    <span>{diag}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Treatment Approaches */}
            <div className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-navy font-heading border-b border-slate-100 pb-3">
                Evidence-Based Treatment Approaches
              </h2>
              <div className="space-y-2.5">
                {cond.treatments.map((tr, i) => (
                  <div key={i} className="p-3.5 rounded-xl border border-slate-100 bg-surface-light flex items-start gap-3 text-xs sm:text-sm text-navy">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                    <span>{tr}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* When to Consult a Specialist */}
            <div className="p-6 rounded-2xl bg-amber-50 border border-amber-200 space-y-2 text-xs sm:text-sm">
              <div className="flex items-center gap-2 font-bold text-amber-900">
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
                <span>When to Consult a Pulmonologist</span>
              </div>
              <p className="text-amber-800 leading-relaxed">
                {cond.whenToConsult}
              </p>
            </div>

            {/* Medical FAQs */}
            <div className="space-y-4 pt-4 border-t border-slate-100">
              <h2 className="text-xl sm:text-2xl font-bold text-navy font-heading flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-secondary" />
                <span>Questions Patients Frequently Ask</span>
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
                <span>Related Patient Educational Articles</span>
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
            <div className="bg-primary text-white p-6 rounded-3xl shadow-lg space-y-4">
              <span className="text-[10px] font-bold uppercase tracking-wider bg-secondary px-2.5 py-0.5 rounded-full inline-block">
                Clinical Enquiry
              </span>
              <h3 className="text-lg font-bold font-heading">
                Need an Evaluation for {cond.title}?
              </h3>
              <p className="text-xs text-slate-200 leading-relaxed">
                Consult with Dr. Satyajit Acharya at SUM Ultimate Medicare, Bhubaneswar for systematic diagnostic tests and therapy.
              </p>
              
              <div className="pt-2">
                <Link
                  href="/appointment"
                  className="w-full text-center block bg-secondary hover:bg-secondary-600 text-white font-bold text-xs py-3 rounded-xl shadow transition"
                >
                  Book Consultation Enquiry
                </Link>
              </div>

              <div className="pt-2 text-[11px] text-slate-300 border-t border-primary-600">
                Hospital Desk: <a href="tel:+9106743500500" className="text-accent font-semibold hover:underline">+91 0674 3 500 500</a>
              </div>
            </div>

            {/* Other Conditions List */}
            <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm space-y-3">
              <div className="text-xs font-bold text-navy uppercase tracking-wider">
                All Respiratory Conditions
              </div>
              <ul className="space-y-1.5 text-xs">
                {conditionsData.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/conditions/${c.slug}`}
                      className={`block px-3 py-2 rounded-lg transition-colors ${
                        c.slug === cond.slug
                          ? 'bg-secondary/10 text-secondary font-bold'
                          : 'text-slate-600 hover:bg-surface-light hover:text-navy'
                      }`}
                    >
                      {c.title}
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

