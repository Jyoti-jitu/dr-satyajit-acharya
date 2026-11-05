import Link from 'next/link';
import { Award, Medal, Trophy, Calendar, CheckCircle2, ArrowRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { awardsData } from '@/lib/data';

export const metadata = {
  title: 'Awards & Academic Recognitions | Dr. Satyajit Acharya',
  description: 'Academic honors, research medals, and competitive awards earned by Dr. Satyajit Acharya in pulmonary medicine (RASPULMOCON, NAPCON, Torrent Young Scholar Award).',
};

export default function AwardsPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-surface-light border-b border-slate-200/60 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Awards & Recognitions' }]} />
          <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-bold">
            <Trophy className="w-3.5 h-3.5" />
            <span>Academic & Clinical Distinctions</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-navy font-heading mt-2">
            Awards & Honors in Pulmonary Medicine
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">
            Recognitions conferred at state and national pulmonary congresses for scientific research, clinical presentations, and competitive respiratory medicine oratory.
          </p>
        </div>
      </div>

      <section className="py-14 sm:py-18">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="space-y-6">
            {awardsData.map((award, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-sm card-hover flex flex-col sm:flex-row items-start gap-5"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Award className="w-7 h-7 text-secondary" />
                </div>

                <div className="flex-1 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-white bg-primary px-2.5 py-0.5 rounded-md">
                      {award.year}
                    </span>
                    <span className="text-xs font-bold text-secondary bg-secondary/10 px-2.5 py-0.5 rounded-full">
                      {award.institution}
                    </span>
                  </div>

                  <h2 className="text-lg sm:text-xl font-bold text-navy font-heading">
                    {award.title}
                  </h2>

                  <div className="text-xs font-semibold text-primary">
                    Category: {award.category}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">
                    {award.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-6 rounded-2xl bg-surface-light border border-slate-200 text-xs text-slate-500 text-center space-y-2">
            <p>
              * Academic and research distinctions verified against state and national pulmonary association records (RASPULMOCON, NAPCON, TYSA).
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="text-primary font-bold hover:text-secondary inline-flex items-center gap-1"
              >
                <span>Read Full Doctor Biography</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}

