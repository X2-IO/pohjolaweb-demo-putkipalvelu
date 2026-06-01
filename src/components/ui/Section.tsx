import type { ReactNode } from "react";

/*
 * Yhtenäinen osio-kääre, joka antaa pystypaddingin ja keskitetyn
 * sisältöleveyden. Pitää sivut tasaisina ja mobiilipohjaisina.
 */
interface SectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  /** Sisäisen sisällön leveysrajoitus ja vaakapadding */
  container?: boolean;
}

export default function Section({
  children,
  id,
  className = "",
  container = true,
}: SectionProps) {
  return (
    <section id={id} className={`py-16 sm:py-20 lg:py-24 ${className}`}>
      {container ? (
        <div className="mx-auto w-full max-w-content px-5 sm:px-6 lg:px-8">
          {children}
        </div>
      ) : (
        children
      )}
    </section>
  );
}
