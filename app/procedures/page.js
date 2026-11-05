import Link from 'next/link';
import { Activity, ChevronRight, CheckCircle2, ShieldAlert, Sparkles } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { proceduresData } from '@/lib/data';

export const metadata = {
  title: 'Diagnostic & Interventional Procedures | Dr. Satyajit Acharya Bhubaneswar',
  description: 'Advanced bronchoscopic and pleural procedures including flexible bronchoscopy, BAL, pleural aspiration, and USG-guided lung biopsy at SUM Ultimate Medicare.',
};

export default function ProceduresPage() {
  return (
    <div className="bg-white">
      <div className="bg-surface-light border-b border-slate-200/60 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Procedures' }]} />
          <h1 className="text-2xl sm:text-4xl font-extrabold text-navy font-heading mt-2">
            Procedures & Interventional Pulmonology
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
            Minimally invasive diagnostic and therapeutic bronchoscopy and ultrasound-guided thoracic interventions.
          </p>
        </div>
      </div>

      <section className="py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {proceduresData.map((proc) => (
              <div
                key={proc.slug}
                className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm card-hover flex flex-col justify-between"
              >
                <div>
                  <div className="text-[10px] font-bold text-secondary uppercase tracking-wider bg-secondary/10 px-2.5 py-0.5 rounded-full inline-block mb-3">
                    {proc.category}
                  </div>
                  <h2 className="text-lg font-bold text-navy font-heading mb-2">
                    {proc.title}
                  </h2>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {proc.shortDesc}
                  </p>

                  <div className="bg-surface-light p-3 rounded-xl border border-slate-100 text-xs text-slate-600 mb-5">
                    <strong className="text-navy block mb-1">Key Indications:</strong>
                    <ul className="space-y-1">
                      {proc.indications.slice(0, 2).map((ind, i) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <span className="text-secondary">•</span>
                          <span>{ind}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <Link
                    href={`/procedures/${proc.slug}`}
                    className="w-full inline-flex items-center justify-center gap-1.5 bg-surface-light hover:bg-primary hover:text-white text-navy font-semibold text-xs py-2.5 rounded-xl border border-slate-200 transition-colors"
                  >
                    <span>View Procedure Details & Recovery</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

