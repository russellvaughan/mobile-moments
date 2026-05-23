import Link from "next/link";
import Image from "next/image";
import { categories, services } from "@/data/seed";
import VerificationBadges from "./VerificationBadges";

export default function PractitionerCard({ practitioner, distance }) {
  const specialisms = practitioner.specialisms.slice(0, 3);
  const showDistance = typeof distance === "number";
  const categoryNames = Array.from(
    new Set(
      practitioner.services
        .map((serviceId) => services.find((service) => service.id === serviceId))
        .filter(Boolean)
        .map((service) => {
          return categories.find((category) => category.id === service.category)?.name;
        })
        .filter(Boolean),
    ),
  );

  return (
    <article className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200 transition hover:-translate-y-0.5 hover:shadow-md sm:p-6">
      <div className="flex items-start gap-4">
        <Image
          src={practitioner.photoUrl}
          alt=""
          width={64}
          height={64}
          sizes="64px"
          className="h-16 w-16 shrink-0 rounded-full object-cover shadow-sm ring-1 ring-stone-200 saturate-[0.82]"
        />

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold leading-snug text-stone-950">
                {practitioner.name}
              </h2>
              <p className="mt-0.5 text-base text-stone-600">
                {practitioner.town}
              </p>
            </div>
            <p className="shrink-0 rounded-full bg-taupe-50 px-3 py-1 text-sm font-semibold text-taupe-700">
              From &pound;{practitioner.priceFrom}
            </p>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-stone-600">
            <span aria-label={`${practitioner.rating} out of 5 stars`}>
              <span className="text-taupe-700" aria-hidden="true">
                &#9733;
              </span>{" "}
              <span className="font-semibold text-stone-900">
                {practitioner.rating.toFixed(1)}
              </span>{" "}
              ({practitioner.reviewCount})
            </span>
            {showDistance ? (
              <span>{distance.toFixed(1)} miles away</span>
            ) : null}
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2 text-sm font-semibold text-stone-700">
        {categoryNames.slice(0, 3).map((categoryName) => (
          <span
            key={categoryName}
            className="rounded-full bg-stone-100 px-3 py-1"
          >
            {categoryName}
          </span>
        ))}
      </div>

      <p className="mt-4 line-clamp-2 text-base leading-7 text-stone-700">
        {practitioner.bio}
      </p>

      {specialisms.length ? (
        <div className="mt-5 flex flex-wrap gap-2">
          {specialisms.map((specialism) => (
            <span
              key={specialism}
              className="rounded-full bg-[#f3f0e8] px-3 py-1 text-sm font-medium text-stone-700"
            >
              {specialism}
            </span>
          ))}
        </div>
      ) : null}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-stone-100 pt-5">
        <VerificationBadges
          verifications={practitioner.verifications}
          compact
        />
        <Link
          href={`/practitioners/${practitioner.id}`}
          className="tap-target inline-flex items-center justify-center rounded-full bg-brand-800 px-5 text-base font-semibold text-white shadow-sm transition hover:bg-brand-900"
        >
          View & book
        </Link>
      </div>
    </article>
  );
}
