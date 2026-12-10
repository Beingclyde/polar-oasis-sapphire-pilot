import { cn } from "@/lib/cn";

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn("size-8", className)}>
      <path
        className="fill-current"
        d="M5.2 26.5V11.4L16 3.2l10.8 8.2v15.1h-6.1V16.8h-9.4v9.7H5.2z"
      />
      <path className="fill-primary" d="M13.2 16.8h5.6V26.5h-5.6z" />
    </svg>
  );
}
