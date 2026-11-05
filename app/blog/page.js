import Link from 'next/link';
import { BookOpen, Calendar, Clock, ChevronRight, User } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { blogArticles } from '@/lib/data';

export const metadata = {
  title: 'Patient Education & Respiratory Health Blog | Dr. Satyajit Acharya',
  description: 'Evidence-based articles on asthma, COPD, sleep apnea, and bronchoscopy authored by Dr. Satyajit Acharya in Bhubaneswar.',
};

export default function BlogPage() {
  return (
    <div className="bg-white">
      <div className="bg-surface-light border-b border-slate-200/60 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Patient Education' }]} />
          <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-bold">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Respiratory Health Literacy</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-navy font-heading mt-2">
            Patient Education & Articles
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">
            Clear, scientifically verified guides designed to help patients understand chronic lung illnesses, inhalation techniques, and sleep health.
          </p>
        </div>
      </div>

      <section className="py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogArticles.map((article) => (
              <article
                key={article.slug}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-sm card-hover flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 mb-3">
                    <span className="font-bold text-secondary uppercase bg-secondary/10 px-2 py-0.5 rounded">
                      {article.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {article.readTime}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-navy font-heading mb-2 leading-snug">
                    {article.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-4 mb-6">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="text-[11px] text-slate-500 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-secondary" />
                    <span>{article.author}</span>
                  </div>
                  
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
    </div>
  );
}

