import { ShieldAlert } from "lucide-react";

export default function Disclaimer({ className = "" }: { className?: string }) {
  return (
    <div className={`flex gap-3 rounded-2xl border border-border bg-muted/60 p-4 text-sm text-muted-foreground ${className}`}>
      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
      <p>
        For education and research only. This model has not been clinically validated and must not be used to
        diagnose, treat or rule out any condition. Always consult a qualified medical professional.
      </p>
    </div>
  );
}
