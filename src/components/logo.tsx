import { Zap } from 'lucide-react';

export default function Logo({ className }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 text-primary ${className}`}>
      <div className="rounded-lg bg-primary p-2 text-primary-foreground">
        <Zap className="h-6 w-6" />
      </div>
      <span className="font-headline text-xl font-bold text-foreground">E-World Synergy</span>
    </div>
  );
}
