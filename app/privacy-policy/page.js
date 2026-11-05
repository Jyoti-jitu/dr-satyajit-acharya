import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata = {
  title: 'Privacy Policy | Dr. Satyajit Acharya',
  description: 'Privacy policy and patient data confidentiality guidelines for Dr. Satyajit Acharya medical website.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white">
      <div className="bg-surface-light border-b border-slate-200/60 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />
          <h1 className="text-2xl sm:text-4xl font-extrabold text-navy font-heading mt-2">
            Privacy Policy
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Effective Date: November 2024
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-slate-700 space-y-6 text-sm sm:text-base leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg sm:text-xl font-bold text-navy font-heading">1. Commitment to Patient Confidentiality</h2>
          <p>
            Dr. Satyajit Acharya (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) is committed to upholding strict ethical and clinical standards regarding patient confidentiality. We recognize that healthcare information is sensitive and private.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg sm:text-xl font-bold text-navy font-heading">2. Information Collected</h2>
          <p>
            When you use our appointment enquiry form, we collect the basic contact details you voluntarily provide:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-600">
            <li>Patient full name</li>
            <li>Mobile phone number</li>
            <li>Email address (optional)</li>
            <li>Preferred consultation facility, date, and time slot</li>
            <li>Brief description of reason for visit (optional)</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg sm:text-xl font-bold text-navy font-heading">3. Use of Information</h2>
          <p>
            The collected information is used solely to:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-600">
            <li>Coordinate and confirm your clinical appointment schedule.</li>
            <li>Contact you regarding consultation updates or clinical instructions prior to your visit.</li>
            <li>Respond to direct clinical enquiries submitted via our website.</li>
          </ul>
          <p>
            We do not sell, rent, or trade your personal information to any third parties or marketing brokers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg sm:text-xl font-bold text-navy font-heading">4. Data Security</h2>
          <p>
            We implement administrative and technical measures to safeguard personal contact information against unauthorized access, alteration, or disclosure.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg sm:text-xl font-bold text-navy font-heading">5. Questions & Contact</h2>
          <p>
            For privacy inquiries or to request deletion of your enquiry record, please contact the clinic coordination desk or email us at sumum_bbsr@soahospitals.com.
          </p>
        </section>
      </div>
    </div>
  );
}

