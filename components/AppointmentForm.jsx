'use client';

import { useState, useEffect } from 'react';
import { 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  MessageSquare, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle,
  Loader2,
  ExternalLink
} from 'lucide-react';
import { doctorInfo } from '@/lib/data';

export default function AppointmentForm({ defaultLocation = "sum-ultimate-medicare" }) {
  const [formData, setFormData] = useState({
    patientName: '',
    mobile: '',
    email: '',
    location: defaultLocation,
    preferredDate: '',
    preferredTime: '10:30 AM',
    enquiry: '',
    consent: true,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successData, setSuccessData] = useState(null);
  const [minDate, setMinDate] = useState('');

  useEffect(() => {
    try {
      setMinDate(new Date().toISOString().split('T')[0]);
    } catch (e) {
      // Fallback
    }
  }, []);

  const locations = [
    {
      id: "sum-ultimate-medicare",
      name: "SUM Ultimate Medicare, Bhubaneswar",
      subtitle: "Kalinga Nagar, Ghatikia (Mon–Sat 10:00 AM – 4:00 PM)",
      phone: "+91 0674 3 500 500"
    },
    {
      id: "respitronics-clinic",
      name: "Respitronics | Advanced Chest Clinic",
      subtitle: "Dharma Vihar, Khandagiri (Evening By Appointment)",
      phone: "+91 93218 62521"
    }
  ];

  const timeSlots = [
    "10:00 AM",
    "10:30 AM",
    "11:00 AM",
    "11:30 AM",
    "12:00 PM",
    "12:30 PM",
    "02:00 PM",
    "02:30 PM",
    "03:00 PM",
    "03:30 PM",
    "05:30 PM",
    "06:30 PM"
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Client-side validations
    if (!formData.patientName.trim()) {
      setError('Please enter patient name.');
      return;
    }
    const cleanPhone = formData.mobile.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!formData.preferredDate) {
      setError('Please select a preferred appointment date.');
      return;
    }
    if (!formData.consent) {
      setError('Please confirm consent to be contacted.');
      return;
    }

    setLoading(true);

    try {
      const selectedLoc = locations.find(l => l.id === formData.location);
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientName: formData.patientName.trim(),
          mobile: formData.mobile.trim(),
          email: formData.email.trim(),
          location: formData.location,
          locationName: selectedLoc ? selectedLoc.name : formData.location,
          preferredDate: formData.preferredDate,
          preferredTime: formData.preferredTime,
          enquiry: formData.enquiry.trim()
        })
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || 'Failed to submit appointment enquiry.');
      }

      setSuccessData(json.data);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please call the hospital desk directly.');
    } finally {
      setLoading(false);
    }
  };

  const selectedLoc = locations.find(l => l.id === formData.location) || locations[0];

  // Pre-formatted WhatsApp enquiry message
  const whatsappText = encodeURIComponent(
    `Hello Dr. Satyajit Acharya's Desk, I would like to enquire about an appointment for ${formData.patientName || 'a patient'}. Preferred date: ${formData.preferredDate || 'Earliest available'}. Location: ${selectedLoc.name}.`
  );
  const whatsappUrl = `https://wa.me/919321862521?text=${whatsappText}`;

  if (successData) {
    return (
      <div className="bg-white rounded-2xl p-8 border border-secondary/20 shadow-xl text-center space-y-5 animate-in fade-in duration-300">
        <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-secondary bg-secondary/10 px-3 py-1 rounded-full">
            Enquiry Received
          </span>
          <h3 className="text-2xl font-bold text-navy mt-3 font-heading">
            Thank You, {successData.patientName}
          </h3>
          <p className="text-sm text-slate-600 mt-2 max-w-md mx-auto">
            Your appointment enquiry for <strong>Dr. Satyajit Acharya</strong> has been recorded.
          </p>
        </div>

        <div className="bg-surface-light rounded-xl p-4 text-left text-xs space-y-2 border border-slate-100 max-w-md mx-auto">
          <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
            <span className="text-slate-500">Enquiry ID:</span>
            <span className="font-mono font-semibold text-primary">{successData.id}</span>
          </div>
          <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
            <span className="text-slate-500">Location:</span>
            <span className="font-semibold text-navy">{successData.locationName}</span>
          </div>
          <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
            <span className="text-slate-500">Preferred Date & Time:</span>
            <span className="font-semibold text-navy">{successData.preferredDate} at {successData.preferredTime}</span>
          </div>
          <div className="flex justify-between pt-1">
            <span className="text-slate-500">Current Status:</span>
            <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-amber-100 text-amber-800">
              Pending Coordination
            </span>
          </div>
        </div>

        <div className="p-4 bg-primary/5 rounded-xl border border-primary/10 text-xs text-slate-600 text-left max-w-md mx-auto space-y-1">
          <div className="font-semibold text-primary flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-secondary" />
            <span>Next Steps:</span>
          </div>
          <p>
            The hospital coordination desk will contact you at <strong>{successData.mobile}</strong> to confirm the exact consultation time slot.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2 max-w-md mx-auto">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow transition-colors"
          >
            <span>Fast-track via WhatsApp</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          
          <button
            onClick={() => {
              setSuccessData(null);
              setFormData({
                patientName: '',
                mobile: '',
                email: '',
                location: defaultLocation,
                preferredDate: '',
                preferredTime: '10:30 AM',
                enquiry: '',
                consent: true,
              });
            }}
            className="inline-flex items-center justify-center text-xs text-slate-600 hover:text-navy px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl">
      <div className="mb-6">
        <div className="flex items-center gap-2 text-secondary text-xs font-bold uppercase tracking-wider mb-1">
          <Calendar className="w-4 h-4" />
          <span>Patient Appointment Desk</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-navy font-heading">
          Request an Appointment
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Schedule your clinical visit with Dr. Satyajit Acharya at SUM Ultimate Medicare or chest clinic.
        </p>
      </div>

      {error && (
        <div className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Preferred Consultation Location */}
        <div>
          <label className="block text-xs font-bold text-navy mb-1.5">
            Preferred Consultation Facility *
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {locations.map((loc) => (
              <label
                key={loc.id}
                className={`flex flex-col p-3 rounded-xl border cursor-pointer text-xs transition-all ${
                  formData.location === loc.id
                    ? 'border-secondary bg-secondary/5 ring-1 ring-secondary shadow-sm'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-navy">{loc.name}</span>
                  <input
                    type="radio"
                    name="location"
                    value={loc.id}
                    checked={formData.location === loc.id}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="accent-secondary"
                  />
                </div>
                <span className="text-[11px] text-slate-500 mt-1">{loc.subtitle}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Patient Name */}
        <div>
          <label className="block text-xs font-bold text-navy mb-1">
            Patient Full Name *
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              required
              placeholder="e.g. Ramesh Chandra Patnaik"
              value={formData.patientName}
              onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 focus:border-secondary focus:ring-1 focus:ring-secondary text-navy placeholder:text-slate-400 transition"
            />
          </div>
        </div>

        {/* Contact info grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-navy mb-1">
              Mobile Contact Number *
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="tel"
                required
                placeholder="10-digit mobile number"
                value={formData.mobile}
                onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 focus:border-secondary focus:ring-1 focus:ring-secondary text-navy placeholder:text-slate-400 transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-navy mb-1">
              Email Address (Optional)
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="email"
                placeholder="For appointment details"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 focus:border-secondary focus:ring-1 focus:ring-secondary text-navy placeholder:text-slate-400 transition"
              />
            </div>
          </div>
        </div>

        {/* Date and Time */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-navy mb-1">
              Preferred Date *
            </label>
            <div className="relative">
              <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
              <input
                type="date"
                required
                min={minDate || undefined}
                value={formData.preferredDate}
                onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 focus:border-secondary focus:ring-1 focus:ring-secondary text-navy transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-navy mb-1">
              Preferred Time Slot
            </label>
            <div className="relative">
              <Clock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
              <select
                value={formData.preferredTime}
                onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 focus:border-secondary focus:ring-1 focus:ring-secondary text-navy bg-white transition"
              >
                {timeSlots.map(time => (
                  <option key={time} value={time}>{time}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Short symptom enquiry */}
        <div>
          <label className="block text-xs font-bold text-navy mb-1">
            Reason for Consultation / Symptoms (Optional)
          </label>
          <div className="relative">
            <textarea
              rows={2}
              placeholder="e.g. Chronic cough, breathlessness, asthma review, sleep apnea / snoring evaluation..."
              value={formData.enquiry}
              onChange={(e) => setFormData({ ...formData, enquiry: e.target.value })}
              className="w-full p-3 text-xs sm:text-sm rounded-xl border border-slate-200 focus:border-secondary focus:ring-1 focus:ring-secondary text-navy placeholder:text-slate-400 transition"
            />
          </div>
        </div>

        {/* Consent checkbox */}
        <div className="flex items-start gap-2 pt-1">
          <input
            type="checkbox"
            id="consent"
            required
            checked={formData.consent}
            onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
            className="mt-0.5 accent-secondary h-4 w-4 rounded border-slate-300"
          />
          <label htmlFor="consent" className="text-[11px] text-slate-600 leading-tight">
            I agree to receive appointment coordination calls or messages. I understand this is an appointment enquiry and the final slot is subject to clinical schedule confirmation.
          </label>
        </div>

        {/* Submit button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary hover:bg-primary-600 disabled:opacity-70 text-white font-semibold py-3 px-6 rounded-xl shadow-md shadow-primary/20 hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 text-sm"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-accent" />
                <span>Transmitting Enquiry...</span>
              </>
            ) : (
              <>
                <Calendar className="w-4 h-4 text-accent" />
                <span>Submit Appointment Request</span>
              </>
            )}
          </button>
        </div>

        {/* Direct Channels */}
        <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>Need immediate assistance?</span>
          <div className="flex items-center gap-3">
            <a
              href="tel:+9106743500500"
              className="font-semibold text-primary hover:text-secondary flex items-center gap-1"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call 0674 3 500 500</span>
            </a>
            <span>•</span>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>

      </form>
    </div>
  );
}

