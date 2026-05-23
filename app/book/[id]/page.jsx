import Link from "next/link";
import { notFound } from "next/navigation";
import BookingForm from "@/components/BookingForm";
import SiteHeader from "@/components/SiteHeader";
import {
  getPractitionerById,
  getPractitioners,
  getServicesForPractitioner,
} from "@/lib/data";

export function generateStaticParams() {
  return getPractitioners().map((practitioner) => ({
    id: practitioner.id,
  }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const practitioner = getPractitionerById(id);

  return {
    title: practitioner
      ? `Book ${practitioner.name} | Mobile Moments`
      : "Book a visit | Mobile Moments",
  };
}

export default async function BookPage({ params, searchParams }) {
  const { id } = await params;
  const resolvedSearchParams = await searchParams;
  const practitioner = getPractitionerById(id);

  if (!practitioner) {
    notFound();
  }

  const services = getServicesForPractitioner(practitioner);

  return (
    <main className="min-h-screen">
      <SiteHeader compact />
      <div className="mx-auto max-w-2xl px-5 py-10 sm:px-8 sm:py-14">
        <Link
          href={`/practitioners/${practitioner.id}`}
          className="inline-flex text-sm font-semibold text-stone-600 hover:text-brand-800"
        >
          Back to profile
        </Link>

        <section className="mt-6">
          <div className="mb-8 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200 sm:p-6">
            <p className="text-stone-600">Booking with</p>
            <h1 className="mt-1 text-3xl font-semibold leading-tight text-stone-950">
              {practitioner.name}
            </h1>
          </div>

          <BookingForm
            practitioner={practitioner}
            services={services}
            initialServiceId={resolvedSearchParams?.service}
          />
        </section>
      </div>
    </main>
  );
}
