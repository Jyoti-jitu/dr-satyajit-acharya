import { notFound } from 'next/navigation';
import Link from 'next/link';
import { BookOpen, Calendar, Clock, User, ArrowRight, ShieldCheck, Share2 } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { blogArticles } from '@/lib/data';

export async function generateStaticParams() {
  return blogArticles.map((a) => ({
    slug: a.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = blogArticles.find((a) => a.slug === slug);
  if (!article) return { title: 'Article Not Found' };

  return {
    title: `${article.title} | Dr. Satyajit Acharya`,
    description: article.excerpt,
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const article = blogArticles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    author: {
      '@type': 'Person',
      name: article.author
    },
    publisher: {
      '@type': 'Person',
      name: 'Dr. Satyajit Acharya'
    },
    datePublished: '2024-10-18',
    mainEntityOfPage: `https://drsatyajitacharya.com/blog/${article.slug}`
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <div className="bg-surface-light border-b border-slate-200/60 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Patient Education', href: '/blog' },
              { label: article.title }
            ]}
          />
          <div className="mt-3 flex items-center gap-3 text-xs text-secondary font-semibold">
            <span className="uppercase bg-secondary/10 px-2.5 py-0.5 rounded-full">{article.category}</span>
            <span>•</span>
            <span className="text-slate-500">{article.readTime}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-navy font-heading mt-2 leading-tight">
            {article.title}
          </h1>
          <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
            <div className="flex items-center gap-1.5 font-semibold text-primary">
              <User className="w-3.5 h-3.5 text-secondary" />
              <span>{article.author}</span>
            </div>
            <span>•</span>
            <span>Published: {article.date}</span>
          </div>
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed text-sm sm:text-base space-y-4">
          <div className="p-4 rounded-2xl bg-surface-light border border-slate-200/80 text-xs sm:text-sm text-slate-600 italic">
            {article.excerpt}
          </div>
          
          <div className="whitespace-pre-line text-sm sm:text-base">
            {article.content}
          </div>
        </div>

        {/* Doctor signature banner */}
        <div className="mt-12 p-6 rounded-3xl bg-surface-light border border-slate-200/80 flex flex-col sm:flex-row items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center font-bold text-lg shrink-0">
            SA
          </div>
          <div className="flex-1 text-center sm:text-left space-y-1">
            <div className="font-bold text-navy text-sm sm:text-base font-heading">Dr. Satyajit Acharya</div>
            <p className="text-xs text-slate-600">
              MBBS, DNB (Respiratory Diseases), PDF (Pulmonology, CMC Vellore)
            </p>
            <p className="text-[11px] text-slate-500">
              Consultant Pulmonologist & Sleep Specialist, SUM Ultimate Medicare, Bhubaneswar
            </p>
          </div>
          <Link
            href="/appointment"
            className="bg-primary hover:bg-primary-600 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow transition shrink-0"
          >
            Book Appointment
          </Link>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 text-xs text-slate-400 text-center">
          * Medical information provided is for educational purposes and is not intended to replace personalized clinical judgment.
        </div>
      </article>
    </div>
  );
}

