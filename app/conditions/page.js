import Link from 'next/link';
import { Activity, ChevronRight, CheckCircle2, AlertCircle } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { conditionsData } from '@/lib/data';

export const metadata = {
  title: 'Respiratory Conditions Diagnosed & Managed | Dr. Satyajit Acharya',
  description: 'Learn about asthma, COPD, interstitial lung disease (ILD), sleep apnea, pulmonary fibrosis, pneumonia, tuberculosis, and pleural diseases.',
};

export default function ConditionsPage() {
  return (
    <div className="bg-white">
      <div className="bg-surface-light border-b border-slate-200/60 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Conditions' }]} />
          <h1 className="text-2xl sm:text-4xl font-extrabold text-navy font-heading mt-2">
            Respiratory & Lung Conditions
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
            In-depth patient guides on symptoms, risk factors, modern diagnostic tests, and evidence-based treatments for common to complex chest diseases.
          </p>
        </div>
      </div>

      <section className="py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {conditionsData.map((cond) => (
              <div
                key={cond.slug}
                className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm card-hover flex flex-col justify-between"
              >
                <div>
                  <div className="text-[10px] font-bold text-secondary uppercase tracking-wider bg-secondary/10 px-2.5 py-0.5 rounded-full inline-block mb-3">
                    {cond.severity}
                  </div>
                  <h2 className="text-lg font-bold text-navy font-heading mb-2">
                    {cond.title}
                  </h2>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {cond.shortDesc}
                  </p>

                  <div className="space-y-1.5 pt-3 border-t border-slate-100 mb-5">
                    <div className="text-[11px] font-bold text-primary uppercase">Typical Warning Signs:</div>
                    {cond.symptoms.slice(0, 3).map((sym, i) => (
                      <div key={i} className="text-xs text-slate-600 flex items-start gap-1.5">
                        <span className="text-secondary font-bold">•</span>
                        <span>{sym}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <Link
                    href={`/conditions/${cond.slug}`}
                    className="w-full inline-flex items-center justify-center gap-1.5 bg-surface-light hover:bg-primary hover:text-white text-navy font-semibold text-xs py-2.5 rounded-xl border border-slate-200 transition-colors"
                  >
                    <span>View Clinical Guide & Symptoms</span>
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

