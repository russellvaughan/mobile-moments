import PractitionerCard from "@/components/PractitionerCard";
import SiteHeader from "@/components/SiteHeader";
import { getPractitioners } from "@/lib/data";

export const metadata = {
  title: "Practitioners | Mobile Moments",
};

export default function PractitionersPage() {
  const practitioners = [...getPractitioners()].sort((a, b) => {
    return b.rating - a.rating || b.reviewCount - a.reviewCount;
  });

  return (
    <main className="min-h-screen">
      <SiteHeader compact />
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <section className="mx-auto mt-12 max-w-2xl">
          <h1 className="text-4xl font-semibold leading-tight text-stone-950">
            All practitioners
          </h1>
          <p className="mt-4 text-lg leading-8 text-stone-700">
            A simple view of the seed data for testing and browsing the full
            prototype.
          </p>
        </section>

        <section className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {practitioners.map((practitioner) => (
            <PractitionerCard
              key={practitioner.id}
              practitioner={practitioner}
            />
          ))}
        </section>
      </div>
    </main>
  );
}
