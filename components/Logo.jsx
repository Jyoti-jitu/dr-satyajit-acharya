import Image from 'next/image';
import Link from 'next/link';

export default function Logo({ 
  size = 'md', 
  showText = true, 
  variant = 'default', // 'default' | 'light' (for dark backgrounds) | 'emblem-only'
  className = '' 
}) {
  const dimensions = {
    xs: { width: 32, height: 32, box: 'w-8 h-8', textTitle: 'text-sm', textSub: 'text-[10px]' },
    nav: { width: 38, height: 38, box: 'w-9 h-9 sm:w-10 sm:h-10', textTitle: 'text-sm sm:text-[15px]', textSub: 'text-[10px] sm:text-[11px]' },
    sm: { width: 42, height: 42, box: 'w-10 h-10 sm:w-11 sm:h-11', textTitle: 'text-base sm:text-lg', textSub: 'text-[10px] sm:text-xs' },
    md: { width: 48, height: 48, box: 'w-12 h-12', textTitle: 'text-lg sm:text-xl', textSub: 'text-xs' },
    lg: { width: 64, height: 64, box: 'w-16 h-16', textTitle: 'text-xl sm:text-2xl', textSub: 'text-xs sm:text-sm' },
    xl: { width: 96, height: 96, box: 'w-24 h-24', textTitle: 'text-2xl sm:text-3xl', textSub: 'text-sm' },
  };

  const dim = dimensions[size] || dimensions.md;

  const emblem = (
    <div className={`relative ${dim.box} rounded-full p-0.5 bg-gradient-to-tr from-primary via-secondary to-accent shadow-md shadow-secondary/20 shrink-0 group-hover:scale-105 group-hover:shadow-secondary/40 transition-all duration-300`}>
      {/* Inner ring */}
      <div className="relative w-full h-full rounded-full overflow-hidden bg-navy-dark ring-1 ring-white/20">
        <Image
          src="/images/logo/logo.png"
          alt="Dr. Satyajit Acharya - Pulmonary & Sleep Medicine Logo"
          width={dim.width}
          height={dim.height}
          priority
          className="w-full h-full object-cover rounded-full"
        />
      </div>
      {/* Subtle pulsing glow */}
      <div className="absolute -inset-1 rounded-full bg-secondary/20 blur-sm -z-10 group-hover:bg-secondary/40 transition-colors"></div>
    </div>
  );

  if (!showText) {
    return <div className={`inline-flex items-center ${className}`}>{emblem}</div>;
  }

  const isLight = variant === 'light';

  return (
    <div className={`inline-flex items-center gap-3 group ${className}`}>
      {emblem}
      <div className="flex flex-col">
        <span className={`font-bold font-heading tracking-tight leading-tight transition-colors ${
          dim.textTitle
        } ${
          isLight ? 'text-white group-hover:text-accent' : 'text-primary group-hover:text-secondary'
        }`}>
          Dr. Satyajit Acharya
        </span>
        <div className={`flex items-center gap-1.5 font-semibold ${dim.textSub} ${
          isLight ? 'text-accent' : 'text-secondary'
        }`}>
          <span>Pulmonary & Sleep Medicine</span>
          <span className="inline-block w-1 h-1 rounded-full bg-secondary"></span>
          <span className={`font-normal ${isLight ? 'text-slate-300' : 'text-slate-500'}`}>Bhubaneswar</span>
        </div>
      </div>
    </div>
  );
}

