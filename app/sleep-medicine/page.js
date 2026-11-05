'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Logo from '@/components/Logo';
import { 
  Moon, 
  Sparkles, 
  HeartPulse, 
  Activity, 
  CheckCircle2, 
  AlertCircle, 
  Calendar, 
  ArrowRight,
  ShieldCheck,
  Brain
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';

export default function SleepMedicinePage() {
  // Epworth Sleepiness Scale Interactive Screener
  const [answers, setAnswers] = useState({
    reading: 0,
    watchingTV: 0,
    sittingInactive: 0,
    carPassenger: 0,
    lyingDownAfternoon: 0,
    sittingTalking: 0,
    sittingQuietlyLunch: 0,
    carTraffic: 0
  });

  const [scoreCalculated, setScoreCalculated] = useState(false);

  const totalScore = Object.values(answers).reduce((a, b) => Number(a) + Number(b), 0);

  const getScoreInterpretation = (score) => {
    if (score <= 5) return { level: 'Normal', desc: 'Lower normal daytime sleepiness.', color: 'text-emerald-600', bg: 'bg-emerald-50' };
    if (score <= 10) return { level: 'Borderline', desc: 'Higher normal daytime sleepiness.', color: 'text-amber-600', bg: 'bg-amber-50' };
    if (score <= 15) return { level: 'Mild to Moderate Apnea Risk', desc: 'Significant daytime somnolence. Clinical sleep evaluation advised.', color: 'text-orange-600', bg: 'bg-orange-50' };
    return { level: 'Severe Sleepiness', desc: 'High risk of sleep-disordered breathing or severe OSA. Consult a sleep specialist.', color: 'text-rose-600', bg: 'bg-rose-50' };
  };

  const handleSelectChange = (key, val) => {
    setAnswers(prev => ({ ...prev, [key]: parseInt(val) }));
    setScoreCalculated(true);
  };

  const questions = [
    { id: 'reading', text: 'Sitting and reading' },
    { id: 'watchingTV', text: 'Watching television' },
    { id: 'sittingInactive', text: 'Sitting inactive in a public place (e.g. theater or meeting)' },
    { id: 'carPassenger', text: 'As a passenger in a car for an hour without a break' },
    { id: 'lyingDownAfternoon', text: 'Lying down to rest in the afternoon when circumstances permit' },
    { id: 'sittingTalking', text: 'Sitting and talking to someone' },
    { id: 'sittingQuietlyLunch', text: 'Sitting quietly after a lunch without alcohol' },
    { id: 'carTraffic', text: 'In a car, while stopped for a few minutes in traffic' }
  ];

  const interp = getScoreInterpretation(totalScore);

  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-surface-light border-b border-slate-200/60 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Sleep Medicine & Polysomnography' }]} />
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mt-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-white text-xs font-bold mb-2">
                <Moon className="w-3.5 h-3.5 text-accent" />
                <span>Sleep-Disordered Breathing Center</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-navy font-heading">
                Sleep Medicine & Obstructive Sleep Apnea
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-3xl leading-relaxed">
                Specialized diagnosis of snoring, obstructive sleep apnea (OSA), nocturnal hypoxemia, and CPAP therapy titration in Bhubaneswar, Odisha.
              </p>
            </div>
            
            <div className="hidden sm:flex shrink-0 p-2 rounded-2xl bg-white border border-slate-200/80 shadow-md">
              <Logo size="lg" showText={false} />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        
        {/* Section 1: Clinical Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-secondary">
              Clinical Significance
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy font-heading">
              Why Sleep Disorders Are Serious Cardiovascular Conditions
            </h2>
            <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <p>
                Sleep is vital for physiological restoration, memory consolidation, and cardiovascular recuperation. When an individual suffers from <strong>Obstructive Sleep Apnea (OSA)</strong>, the upper airway repeatedly collapses during sleep, leading to dramatic drops in blood oxygen and micro-awakenings.
              </p>
              <p>
                Left untreated, repetitive nocturnal hypoxia triggers chronic sympathetic activation, contributing directly to <strong>resistant hypertension, cardiac arrhythmias (atrial fibrillation), stroke, type-2 diabetes, and severe cognitive impairment</strong>.
              </p>
              <p>
                Under Dr. Satyajit Acharya&apos;s guidance, diagnostic sleep studies and CPAP therapy are delivered using international American Academy of Sleep Medicine (AASM) standards.
              </p>
            </div>
            
            <div className="pt-2 text-xs text-slate-500 italic">
              * Note: In-laboratory polysomnography is conducted utilizing the advanced sleep diagnostic facilities at SUM Ultimate Medicare, Bhubaneswar.
            </div>
          </div>

          <div className="lg:col-span-5 bg-surface-light p-6 rounded-3xl border border-slate-200/80 space-y-4">
            <div className="text-xs font-bold uppercase text-primary">Cardiovascular & Metabolic Consequences</div>
            <div className="space-y-2 text-xs text-navy">
              <div className="p-3 bg-white rounded-xl border border-slate-200/60 flex items-start gap-2.5">
                <HeartPulse className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                <span><strong>Hypertension:</strong> Over 50% of people with treatment-resistant high blood pressure have underlying sleep apnea.</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200/60 flex items-start gap-2.5">
                <Activity className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span><strong>Cardiac Arrhythmias:</strong> Nocturnal oxygen drops triple the risk of irregular heart rhythms.</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200/60 flex items-start gap-2.5">
                <Brain className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span><strong>Daytime Fatigue:</strong> Diminished alertness leading to motor vehicle accidents and poor focus.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Interactive Epworth Sleepiness Screener */}
        <div id="screener" className="bg-slate-50 p-6 sm:p-10 rounded-3xl border border-slate-200 space-y-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-secondary">
              Self-Assessment Tool
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-navy font-heading mt-1">
              Epworth Sleepiness Scale (ESS) Screener
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              How likely are you to doze off or fall asleep in the following situations, in contrast to just feeling tired? Select the most appropriate score for each scenario:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {questions.map((q, idx) => (
              <div key={q.id} className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
                <label className="text-xs font-semibold text-navy mb-2 block">
                  {idx + 1}. {q.text}
                </label>
                <select
                  value={answers[q.id]}
                  onChange={(e) => handleSelectChange(q.id, e.target.value)}
                  className="w-full p-2 text-xs rounded-xl border border-slate-200 bg-surface-light text-navy focus:border-secondary focus:outline-none"
                >
                  <option value={0}>0 = Would never doze</option>
                  <option value={1}>1 = Slight chance of dozing</option>
                  <option value={2}>2 = Moderate chance of dozing</option>
                  <option value={3}>3 = High chance of dozing</option>
                </select>
              </div>
            ))}
          </div>

          {/* Screener Result Box */}
          <div className={`p-6 rounded-2xl border ${interp.bg} transition-all`}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs font-bold uppercase text-slate-500">Your Calculated ESS Score:</div>
                <div className="text-3xl font-extrabold text-navy font-heading mt-0.5">
                  {totalScore} <span className="text-xs font-normal text-slate-500">/ 24</span>
                </div>
                <div className={`text-sm font-bold mt-1 ${interp.color}`}>
                  {interp.level}: {interp.desc}
                </div>
              </div>

              {totalScore >= 10 && (
                <Link
                  href="/appointment"
                  className="bg-primary hover:bg-primary-600 text-white font-semibold text-xs px-5 py-3 rounded-xl shadow transition"
                >
                  Enquire for Sleep Consultation &rarr;
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Section 3: Diagnostic Options & Treatments */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-7 rounded-3xl border border-slate-200 shadow-sm space-y-3">
            <h3 className="text-lg font-bold text-navy font-heading">
              Polysomnography (Sleep Study)
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              The gold-standard overnight test recording electroencephalogram (EEG), electrooculogram (EOG), electromyogram (EMG), heart rate, airflow, and blood oxygen levels throughout sleep cycles to diagnose Apnea-Hypopnea Index (AHI).
            </p>
            <div className="pt-2 text-xs text-secondary font-semibold">
              ✓ In-lab Level 1 Polysomnography at SUM Ultimate Medicare
            </div>
          </div>

          <div className="bg-white p-7 rounded-3xl border border-slate-200 shadow-sm space-y-3">
            <h3 className="text-lg font-bold text-navy font-heading">
              CPAP & BiPAP Therapy Titration
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Continuous Positive Airway Pressure (CPAP) acts as a pneumatic splint, preventing airway collapse and immediately restoring restorative, restful sleep while eliminating nocturnal hypoxia.
            </p>
            <div className="pt-2 text-xs text-secondary font-semibold">
              ✓ Professional mask fitting, pressure titration, and compliance tracking
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

