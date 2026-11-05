import Image from 'next/image';
import { ShieldCheck, Award, HeartPulse, CheckCircle2 } from 'lucide-react';

export default function DoctorPhotoCard({
  imageSrc = "/images/doctor/dr-satyajit-acharya-portrait.jpg",
  alt = "Dr. Satyajit Acharya - Pulmonary & Sleep Medicine Specialist Bhubaneswar",
  priority = false,
  variant = "hero"
}) {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      {/* Decorative background glow & geometry */}
      <div className="absolute -inset-2 bg-gradient-to-tr from-primary/10 via-secondary/15 to-accent/20 rounded-3xl blur-xl opacity-75"></div>
      
      {/* Outer frame */}
      <div className="relative bg-white p-3 sm:p-4 rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
        
        {/* Photo Container */}
        <div className="relative aspect-[4/5] sm:aspect-[3/4] w-full rounded-2xl overflow-hidden bg-gradient-to-b from-slate-100 to-slate-200">
          <Image
            src={imageSrc}
            alt={alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 480px"
            priority={priority}
            className="object-cover object-top hover:scale-[1.02] transition-transform duration-500 ease-out"
          />

          {/* Subtle gradient vignette at bottom */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-40"></div>

          {/* In-photo Badge: Verified Pulmonologist */}
          <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full shadow-md flex items-center gap-1.5 border border-slate-100 text-xs font-semibold text-primary">
            <ShieldCheck className="w-4 h-4 text-secondary" />
            <span>Verified Specialist</span>
          </div>

          {/* In-photo Emblem: Official Pulmonary & Sleep Logo */}
          <div className="absolute top-4 right-4 w-12 h-12 rounded-full p-0.5 bg-gradient-to-tr from-primary via-secondary to-accent shadow-lg shadow-black/30 backdrop-blur-md">
            <div className="w-full h-full rounded-full overflow-hidden bg-navy-dark ring-1 ring-white/30">
              <Image
                src="/images/logo/logo.png"
                alt="Dr. Satyajit Acharya Emblem"
                width={48}
                height={48}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* In-photo Badge: Fellowship CMC Vellore */}
          <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3 rounded-xl shadow-lg border border-slate-100 text-xs">
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-primary font-heading">Dr. Satyajit Acharya</span>
              <span className="text-[10px] font-semibold bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                CMC Vellore Trained
              </span>
            </div>
            <div className="text-[11px] text-slate-600 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-secondary shrink-0" />
              <span>MBBS, DNB (Resp. Dis), PDF (Pulmonology)</span>
            </div>
          </div>
        </div>

        {/* Supporting micro-stats bar below photo */}
        <div className="mt-3.5 grid grid-cols-2 gap-2 text-center text-xs">
          <div className="bg-surface-light p-2.5 rounded-xl border border-slate-100">
            <div className="text-secondary font-bold text-sm">SUM Ultimate</div>
            <div className="text-[11px] text-slate-500 font-medium">Bhubaneswar</div>
          </div>
          <div className="bg-surface-light p-2.5 rounded-xl border border-slate-100">
            <div className="text-primary font-bold text-sm">Sleep & Lungs</div>
            <div className="text-[11px] text-slate-500 font-medium">Advanced Center</div>
          </div>
        </div>

      </div>
    </div>
  );
}

