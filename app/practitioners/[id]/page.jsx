import Link from "next/link";
import { notFound } from "next/navigation";
import VerificationBadges from "@/components/VerificationBadges";
import {
  getPractitionerById,
  getPractitioners,
  getServicesForPractitioner,
} from "@/lib/data";

const dayLabels = [
  ["mon", "Mon"],
  ["tue", "Tue"],
  ["wed", "Wed"],
  ["thu", "Thu"],
  ["fri", "Fri"],
  ["sat", "Sat"],
  ["sun", "Sun"],
];

const verificationLabels = {
  dbs: "DBS checked",
  insurance: "Insured",
  qualifications: "Qualified",
  dementiaAwareness: "Dementia awareness",
  disabilityAwareness: "Disability awareness",
};

const avatarColors = [
  "bg-teal-600",
  "bg-amber-500",
  "bg-rose-500",
  "bg-meadow-600",
];

function getAvatarColor(id) {
  const total = id.split("").reduce((sum, character) => {
    return sum + character.charCodeAt(0);
  }, 0);

  return avatarColors[total % avatarColors.length];
}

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
      ? `${practitioner.name} | Mobile Moments`
      : "Practitioner | Mobile Moments",
  };
}

export default async function PractitionerProfilePage({ params }) {
  const { id } = await params;
  const practitioner = getPractitionerById(id);

  if (!practitioner) {
    notFound();
  }

  const services = getServicesForPractitioner(practitioner);
  const verifiedItems = Object.entries(practitioner.verifications)
    .filter(([, verified]) => verified)
    .map(([key]) => verificationLabels[key]);

  return (
    <main className="min-h-screen px-5 py-6 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-3xl">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <Link
              href="/"
              className="text-2xl font-medium leading-tight text-teal-800"
            >
              Mobile Moments
            </Link>
            <p className="mt-1 text-stone-600">A little time, just for you</p>
          </div>
          <Link
            href="/"
            className="tap-target inline-flex items-center justify-center rounded-full bg-white px-5 text-base font-medium text-stone-700 shadow-sm transition hover:bg-teal-50"
          >
            Back to search
          </Link>
        </header>

        <section className="mt-12 rounded-2xl bg-white p-6 shadow-soft sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div
              className={[
                "flex h-28 w-28 shrink-0 items-center justify-center rounded-full text-4xl font-medium text-white",
                getAvatarColor(practitioner.id),
              ].join(" ")}
              aria-hidden="true"
            >
              {practitioner.initials}
            </div>
            <div>
              <h1 className="text-4xl font-medium leading-tight text-stone-950">
                {practitioner.name}
              </h1>
              <p className="mt-2 text-lg text-stone-600">
                {practitioner.town}
              </p>
              <p className="mt-3 text-stone-600">
                <span className="text-amber-500" aria-hidden="true">
                  &#9733;
                </span>{" "}
                {practitioner.rating.toFixed(1)} from{" "}
                {practitioner.reviewCount} reviews
              </p>
            </div>
          </div>
          <p className="mt-8 text-lg leading-8 text-stone-700">
            {practitioner.bio}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-medium text-stone-950">Services</h2>
          <div className="mt-5 space-y-4">
            {services.map((service) => (
              <article
                key={service.id}
                className="rounded-2xl bg-white p-5 shadow-soft sm:p-6"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-xl font-medium text-stone-900">
                      {service.name}
                    </h3>
                    <p className="mt-1 text-stone-600">
                      {service.durationMins} mins, from &pound;
                      {service.priceFrom}
                    </p>
                  </div>
                  <Link
                    href={`/book/${practitioner.id}?service=${service.id}`}
                    className="tap-target inline-flex items-center justify-center rounded-full bg-teal-600 px-5 text-base font-medium text-white shadow-sm transition hover:bg-teal-700"
                  >
                    Book this
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {practitioner.specialisms.length ? (
          <section className="mt-10">
            <h2 className="text-2xl font-medium text-stone-950">
              I&apos;m experienced with
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {practitioner.specialisms.map((specialism) => (
                <span
                  key={specialism}
                  className="rounded-full bg-meadow-50 px-4 py-2 text-meadow-600"
                >
                  {specialism}
                </span>
              ))}
            </div>
          </section>
        ) : null}

        <section className="mt-10 rounded-2xl bg-white p-5 shadow-soft sm:p-6">
          <h2 className="text-2xl font-medium text-stone-950">
            Verifications
          </h2>
          <div className="mt-4">
            <VerificationBadges verifications={practitioner.verifications} />
          </div>
          <ul className="mt-5 space-y-2 text-stone-700">
            {verifiedItems.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-teal-700" aria-hidden="true">
                  &#10003;
                </span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10 rounded-2xl bg-white p-5 shadow-soft sm:p-6">
          <h2 className="text-2xl font-medium text-stone-950">Availability</h2>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {dayLabels.map(([key, label]) => {
              const day = practitioner.availability[key];

              return (
                <div key={key} className="rounded-2xl bg-stone-50 p-4">
                  <p className="font-medium text-stone-900">{label}</p>
                  <p className="mt-2 text-sm text-stone-600">
                    {day.open ? `${day.start} to ${day.end}` : "Unavailable"}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
