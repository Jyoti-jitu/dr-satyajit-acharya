import Link from 'next/link';
import Logo from '@/components/Logo';
import { Home, Phone } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-white px-4 py-16">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="flex justify-center">
          <Logo size="lg" showText={false} />
        </div>
        
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-secondary bg-secondary/10 px-3 py-1 rounded-full">
            404 Error
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy font-heading mt-3">
            Page Not Found
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            The page you are looking for may have been moved or does not exist. Please return to the homepage or contact our reception.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-600 text-white font-semibold px-5 py-2.5 rounded-xl text-xs sm:text-sm shadow"
          >
            <Home className="w-4 h-4 text-accent" />
            <span>Return to Homepage</span>
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 border border-slate-200 text-navy font-semibold px-5 py-2.5 rounded-xl text-xs sm:text-sm hover:bg-surface-light"
          >
            <Phone className="w-4 h-4 text-secondary" />
            <span>Hospital Contact</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

