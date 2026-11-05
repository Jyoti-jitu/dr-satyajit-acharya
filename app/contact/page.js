import Link from 'next/link';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  AlertCircle, 
  ShieldCheck, 
  ExternalLink,
  MessageSquare,
  Building,
  Navigation
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import AppointmentForm from '@/components/AppointmentForm';
import { doctorInfo } from '@/lib/data';

export const metadata = {
  title: 'Contact Dr. Satyajit Acharya | SUM Ultimate Medicare Bhubaneswar',
  description: 'Find hospital and clinic locations for Dr. Satyajit Acharya in Bhubaneswar. Contact numbers, OPD consultation hours, and online appointment booking.',
};

export default function ContactPage() {
  const hospital = doctorInfo.associations[0];
  const clinic = doctorInfo.associations[1];

  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-surface-light border-b border-slate-200/60 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Contact & Clinic Locations' }]} />
          <h1 className="text-2xl sm:text-4xl font-extrabold text-navy font-heading mt-2">
            Contact & Consultation Locations
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">
            Get directions, OPD timings, and contact details for Dr. Satyajit Acharya at SUM Ultimate Medicare and chest clinic in Bhubaneswar.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Location Cards & Emergency */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Primary Hospital Association */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-md space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider bg-secondary/10 text-secondary px-3 py-1 rounded-full">
                  Primary Hospital Practice
                </span>
                <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Verified</span>
                </span>
              </div>

              <h2 className="text-xl font-bold text-navy font-heading">
                {hospital.name}
              </h2>

              <div className="space-y-3 text-xs sm:text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                  <span>{hospital.address}</span>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-secondary shrink-0" />
                  <span>{hospital.timings}</span>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-secondary shrink-0" />
                  <span>Appt Desk: <a href="tel:+9106743500500" className="font-semibold text-primary hover:underline">{hospital.phone}</a></span>
                </div>

                <div className="flex items-center gap-3 text-rose-600">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>Ambulance / Emergency: <strong>{hospital.ambulance}</strong></span>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-secondary shrink-0" />
                  <a href={`mailto:${hospital.email}`} className="text-primary hover:underline">{hospital.email}</a>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center gap-3">
                <a
                  href="https://maps.google.com/?q=SUM+Ultimate+Medicare+Bhubaneswar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-secondary"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Get Driving Directions (Google Maps)</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Independent Clinic Listing */}
            <div className="bg-surface-light rounded-3xl p-6 sm:p-7 border border-slate-200/80 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 px-3 py-1 rounded-full">
                  Independent Clinic Listing
                </span>
                <span className="text-[10px] text-amber-700 font-medium">Prior Appointment</span>
              </div>

              <h2 className="text-xl font-bold text-navy font-heading">
                {clinic.name}
              </h2>

              <div className="space-y-3 text-xs sm:text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                  <span>{clinic.address}</span>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-secondary shrink-0" />
                  <span>{clinic.timings}</span>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-secondary shrink-0" />
                  <span>Contact: <a href="tel:+919321862521" className="font-semibold text-primary hover:underline">{clinic.phone}</a></span>
                </div>
              </div>

              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-[11px] text-amber-800 leading-relaxed">
                * Note: This clinic listing is currently documented for outpatient coordination. Patients are advised to confirm availability prior to in-person arrival.
              </div>
            </div>

            {/* Direct WhatsApp Fast Track Card */}
            <div className="bg-emerald-50 rounded-2xl p-5 border border-emerald-200 flex items-center justify-between gap-4">
              <div>
                <div className="font-bold text-emerald-900 text-xs sm:text-sm">Quick Enquiry via WhatsApp</div>
                <div className="text-[11px] text-emerald-700 mt-0.5">Direct coordinator message link</div>
              </div>
              <a
                href="https://wa.me/919321862521?text=Hello%20Dr.%20Satyajit%20Acharya%20Desk%2C%20I%20would%20like%20to%20enquire%20about%20a%20consultation."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow transition shrink-0 flex items-center gap-1.5"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Chat Now</span>
              </a>
            </div>

          </div>

          {/* Right Column: Interactive Appointment Enquiry Form */}
          <div className="lg:col-span-7">
            <AppointmentForm />
          </div>

        </div>
      </div>
    </div>
  );
}

