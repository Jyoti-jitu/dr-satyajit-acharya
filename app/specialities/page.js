import Link from 'next/link';
import { Activity, Wind, Moon, ShieldAlert, HeartPulse, Sparkles, ChevronRight, CheckCircle2 } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { specialitiesData } from '@/lib/data';

export const metadata = {
  title: 'Clinical Specialities | Pulmonary, Respiratory & Sleep Medicine',
  description: 'Explore clinical specialities offered by Dr. Satyajit Acharya in Bhubaneswar: Pulmonology, Respiratory Medicine, Sleep Medicine, Interventional Bronchoscopy, and Rehab.',
};

export default function SpecialitiesPage() {
  return (
    <div className="bg-white">
      <div className="bg-surface-light border-b border-slate-200/60 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Specialities' }]} />
          <h1 className="text-2xl sm:text-4xl font-extrabold text-navy font-heading mt-2">
            Clinical Specialities
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
            Evidence-based pulmonary and respiratory medicine services delivered with state-of-the-art diagnostic facilities in Bhubaneswar.
          </p>
        </div>
      </div>

      <section className="py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {specialitiesData.map((spec) => (
              <div
                key={spec.slug}
                className="bg-white rounded-3xl p-7 border border-slate-200/80 shadow-sm card-hover flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-5">
                    <Activity className="w-6 h-6 text-secondary" />
                  </div>
                  <h2 className="text-xl font-bold text-navy font-heading mb-3">
                    {spec.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                    {spec.fullDesc.slice(0, 160)}...
                  </p>

                  <div className="space-y-2 mb-6 pt-4 border-t border-slate-100">
                    <div className="text-xs font-bold text-primary uppercase tracking-wider mb-2">Key Areas:</div>
                    {spec.highlights.map((h, i) => (
                      <div key={i} className="text-xs text-slate-600 flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-secondary shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <Link
                    href={spec.slug === 'sleep-medicine' ? '/sleep-medicine' : `/specialities/${spec.slug}`}
                    className="w-full inline-flex items-center justify-center gap-2 bg-surface-light hover:bg-primary hover:text-white text-navy font-bold text-xs py-3 px-4 rounded-xl border border-slate-200 transition-colors"
                  >
                    <span>Read Full Speciality Guide</span>
                    <ChevronRight className="w-4 h-4" />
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

