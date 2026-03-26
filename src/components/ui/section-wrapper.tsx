"use client";

interface SectionWrapperProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  dark?: boolean;
}

export function SectionWrapper({
  id,
  className = "",
  children,
  title,
  subtitle,
  dark,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`py-16 md:py-24 ${dark ? "bg-dark text-white" : ""} ${className}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {(title || subtitle) && (
          <div className="mb-12 text-center md:mb-16">
            {title && (
              <h2
                className={`font-display text-[clamp(1.75rem,4vw,2.5rem)] font-bold tracking-tight ${dark ? "text-white" : "text-foreground"}`}
              >
                {title}
              </h2>
            )}
            {subtitle && (
              <p
                className={`mt-4 text-lg ${dark ? "text-white/70" : "text-muted"}`}
              >
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
