import Link from 'next/link';
import { 
  Calendar, 
  Phone, 
  MessageSquare, 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  AlertCircle 
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import AppointmentForm from '@/components/AppointmentForm';
import { doctorInfo } from '@/lib/data';

export const metadata = {
  title: 'Book an Appointment | Dr. Satyajit Acharya Pulmonologist Bhubaneswar',
  description: 'Schedule a clinical consultation with Dr. Satyajit Acharya at SUM Ultimate Medicare or chest clinic. Direct appointment enquiry, telephone booking, and WhatsApp.',
};

export default function AppointmentPage() {
  const hospital = doctorInfo.associations[0];

  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-surface-light border-b border-slate-200/60 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Book Appointment' }]} />
          <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-white text-xs font-bold">
            <Calendar className="w-3.5 h-3.5 text-accent" />
            <span>Consultation Desk</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-navy font-heading mt-2">
            Schedule a Consultation with Dr. Satyajit Acharya
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">
            Pulmonary Medicine, Interventional Bronchoscopy & Sleep Medicine Consultations at SUM Ultimate Medicare, Bhubaneswar.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-7">
            <AppointmentForm />
          </div>

          {/* Right Column: Pre-consultation checklist & direct contacts */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct Telephone Desk */}
            <div className="bg-primary text-white p-6 sm:p-7 rounded-3xl shadow-lg space-y-4">
              <span className="text-[10px] font-bold uppercase tracking-wider bg-secondary px-2.5 py-0.5 rounded-full inline-block">
                Direct Hospital Desk
              </span>
              <h3 className="text-xl font-bold font-heading">
                Prefer to Call Directly?
              </h3>
              <p className="text-xs text-slate-200 leading-relaxed">
                Connect with the SUM Ultimate Medicare appointment reception desk to secure same-week OPD slots.
              </p>
              
              <div className="pt-1">
                <a
                  href="tel:+9106743500500"
                  className="w-full text-center inline-flex items-center justify-center gap-2 bg-secondary hover:bg-secondary-600 text-white font-bold text-sm py-3 px-4 rounded-xl shadow transition"
                >
                  <Phone className="w-4 h-4 text-accent" />
                  <span>Call +91 0674 3 500 500</span>
                </a>
              </div>

              <div className="pt-2 text-[11px] text-slate-300 border-t border-primary-600 flex items-center justify-between">
                <span>Hospital Timings:</span>
                <span className="font-semibold text-white">Mon–Sat 10 AM – 4 PM</span>
              </div>
            </div>

            {/* Checklist for Patients */}
            <div className="bg-surface-light p-6 rounded-3xl border border-slate-200/80 space-y-3 text-xs">
              <div className="font-bold text-navy text-sm font-heading flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-secondary" />
                <span>What to Bring for Your Consultation</span>
              </div>
              <ul className="space-y-2 text-slate-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-secondary shrink-0 mt-0.5" />
                  <span>Prior chest X-rays or HRCT scans (films and discs if available).</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-secondary shrink-0 mt-0.5" />
                  <span>Previous spirometry (pulmonary function test) reports.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-secondary shrink-0 mt-0.5" />
                  <span>Current prescription list and your inhaler devices.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-secondary shrink-0 mt-0.5" />
                  <span>List of known allergies and medical history notes.</span>
                </li>
              </ul>
            </div>

            {/* Emergency Notice */}
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 space-y-1">
              <div className="font-bold flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-rose-600" />
                <span>Medical Emergency Notice</span>
              </div>
              <p>
                Online appointment forms are for scheduled outpatient consultations. If you or a loved one is in acute respiratory distress, please proceed to the nearest emergency department or call SUM Ultimate Medicare emergency: <strong>+91 0674 266 1111</strong>.
              </p>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

