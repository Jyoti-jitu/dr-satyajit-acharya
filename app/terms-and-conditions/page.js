import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata = {
  title: 'Terms and Conditions | Dr. Satyajit Acharya',
  description: 'Terms of website use, clinical disclaimer, and appointment policies for Dr. Satyajit Acharya medical practice.',
};

export default function TermsPage() {
  return (
    <div className="bg-white">
      <div className="bg-surface-light border-b border-slate-200/60 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Terms & Conditions' }]} />
          <h1 className="text-2xl sm:text-4xl font-extrabold text-navy font-heading mt-2">
            Terms & Conditions
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Effective Date: November 2024
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-slate-700 space-y-6 text-sm sm:text-base leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg sm:text-xl font-bold text-navy font-heading">1. Medical Information Disclaimer</h2>
          <p>
            The content, articles, symptom overviews, and clinical descriptions on this website are provided strictly for general educational and informational awareness. <strong>They do not establish a physician-patient relationship</strong> and must not be used as an individual medical diagnosis or treatment plan.
          </p>
          <p>
            Always seek the direct guidance of a licensed physician for any symptoms or health concerns. Never disregard professional clinical advice because of something you read on this website.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg sm:text-xl font-bold text-navy font-heading">2. Emergency Disclaimer</h2>
          <p>
            This website and its digital appointment forms are not equipped for medical emergencies. In the event of acute respiratory distress, severe chest pain, or sudden deterioration, immediately contact emergency services or reach the SUM Ultimate Medicare Emergency Department (+91 0674 266 1111).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg sm:text-xl font-bold text-navy font-heading">3. Appointment Enquiries</h2>
          <p>
            Submission of an appointment form constitutes an enquiry, not a confirmed reservation. Final appointment confirmation is subject to doctor schedule availability and coordination desk verification.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg sm:text-xl font-bold text-navy font-heading">4. Intellectual Property</h2>
          <p>
            All original text, doctor profile details, and educational content on this website are the intellectual property of Dr. Satyajit Acharya and may not be reproduced without written permission.
          </p>
        </section>
      </div>
    </div>
  );
}

