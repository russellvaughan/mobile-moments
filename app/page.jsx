"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import PractitionerCard from "@/components/PractitionerCard";
import ProxyToggle from "@/components/ProxyToggle";
import ServiceChips from "@/components/ServiceChips";
import SiteHeader from "@/components/SiteHeader";
import { categories } from "@/data/seed";
import { getDistanceFromPostcode } from "@/lib/distance";
import {
  getPractitioners,
  practitionerOffersCategory,
} from "@/lib/data";
import { lookupPostcode } from "@/lib/postcodes";

const proxyStorageKey = "mobileMomentsProxy";

function readStoredProxy() {
  if (typeof window === "undefined") {
    return { isProxy: false, recipientName: "" };
  }

  const storedProxy = window.sessionStorage.getItem(proxyStorageKey);

  if (!storedProxy) {
    return { isProxy: false, recipientName: "" };
  }

  try {
    const parsed = JSON.parse(storedProxy);
    return {
      isProxy: Boolean(parsed.isProxy),
      recipientName: parsed.recipientName ?? "",
    };
  } catch {
    return { isProxy: false, recipientName: "" };
  }
}

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [postcode, setPostcode] = useState("");
  const storedProxy = useMemo(() => readStoredProxy(), []);
  const [isProxy, setIsProxy] = useState(storedProxy.isProxy);
  const [recipientName, setRecipientName] = useState(
    storedProxy.recipientName,
  );
  const postcodeLocation = postcode.trim() ? lookupPostcode(postcode) : null;
  const postcodeUnknown = Boolean(postcode.trim() && !postcodeLocation);

  useEffect(() => {
    window.sessionStorage.setItem(
      proxyStorageKey,
      JSON.stringify({ isProxy, recipientName }),
    );
  }, [isProxy, recipientName]);

  const results = useMemo(() => {
    const practitioners = getPractitioners().filter((practitioner) =>
      practitionerOffersCategory(practitioner, selectedCategory),
    );

    const withDistance = practitioners.map((practitioner) => ({
      practitioner,
      distance: postcodeLocation
        ? getDistanceFromPostcode(postcode, practitioner)
        : null,
    }));

    if (!postcodeLocation) {
      return withDistance.sort((a, b) => {
        return (
          b.practitioner.rating - a.practitioner.rating ||
          b.practitioner.reviewCount - a.practitioner.reviewCount
        );
      });
    }

    return withDistance
      .filter(({ practitioner, distance }) => {
        return distance !== null && distance <= practitioner.travelRadiusMiles;
      })
      .sort((a, b) => {
        return (
          a.distance - b.distance ||
          b.practitioner.rating - a.practitioner.rating
        );
      });
  }, [postcode, postcodeLocation, selectedCategory]);

  return (
    <main className="min-h-screen">
      <SiteHeader />

      <section className="bg-[#faf8f4] px-5 py-10 sm:px-8 sm:py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.02fr_0.98fr]">
          <div>
            <p className="mb-4 inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-800 shadow-sm ring-1 ring-stone-200">
              Trusted mobile beauty and personal care
            </p>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] text-stone-950 sm:text-6xl lg:text-7xl">
              Book a trusted visit to your door
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-9 text-stone-700">
              Local hairdressers, nail technicians, beauty therapists and
              massage therapists who come to you, or to someone you care for.
            </p>

            <div className="mt-8 grid max-w-xl grid-cols-3 gap-3">
              {[
                ["12", "local practitioners"],
                ["4.8", "average rating"],
                ["30+", "postcode areas"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200/80"
                >
                  <p className="text-2xl font-semibold text-stone-950">
                    {value}
                  </p>
                  <p className="mt-1 text-sm leading-5 text-stone-600">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="relative h-[520px] overflow-hidden rounded-[36px] bg-stone-200 shadow-lift">
              <Image
                src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=1300&q=82"
                alt=""
                fill
                priority
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover saturate-[0.78]"
              />
            </div>
            <div className="absolute bottom-6 left-6 right-6 rounded-[28px] bg-white/95 p-5 shadow-soft backdrop-blur">
              <p className="text-sm font-semibold uppercase text-brand-800">
                Designed for real life
              </p>
              <p className="mt-2 text-lg font-medium leading-7 text-stone-950">
                Appointments can work around carers, family, babies, recovery
                and days when leaving home is too much.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="search" className="px-5 pb-10 sm:px-8">
        <div className="mx-auto -mt-8 max-w-6xl rounded-[32px] bg-white p-5 shadow-lift ring-1 ring-stone-200/80 sm:p-7">
          <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
            <div className="space-y-5">
              <div>
                <p className="mb-3 text-base font-semibold text-stone-900">
                  What do you need help with?
                </p>
                <ServiceChips
                  selectedCategory={selectedCategory}
                  onSelect={setSelectedCategory}
                />
              </div>

              <label className="block">
                <span className="mb-2 block text-base font-semibold text-stone-900">
                  Your postcode
                </span>
                <input
                  value={postcode}
                  onChange={(event) => setPostcode(event.target.value)}
                  placeholder="e.g. EH4"
                  className="tap-target w-full rounded-2xl border-0 bg-stone-50 px-5 py-4 text-lg text-stone-900 ring-1 ring-stone-200 placeholder:text-stone-400 focus:ring-2 focus:ring-brand-800"
                />
              </label>
            </div>

            <ProxyToggle
              isProxy={isProxy}
              onProxyChange={setIsProxy}
              recipientName={recipientName}
              onRecipientNameChange={setRecipientName}
            />
          </div>
        </div>
      </section>

      <section id="services" className="px-5 py-12 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase text-brand-800">
                Services
              </p>
              <h2 className="mt-2 text-4xl font-semibold leading-tight text-stone-950">
                Start with what you need
              </h2>
            </div>
            <Link
              href="/practitioners"
              className="tap-target inline-flex items-center justify-center rounded-full bg-brand-800 px-5 text-base font-semibold text-white transition hover:bg-brand-900"
            >
              Browse practitioners
            </Link>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => {
              const selected = selectedCategory === category.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(selected ? "" : category.id);
                    document
                      .getElementById("search")
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className={[
                    "group overflow-hidden rounded-[28px] bg-white text-left shadow-soft ring-1 ring-stone-200/80 transition hover:-translate-y-1 hover:shadow-lift",
                    selected ? "ring-2 ring-brand-800" : "",
                  ].join(" ")}
                >
                  <span className="relative block h-44 overflow-hidden">
                    <Image
                    src={category.imageUrl}
                    alt=""
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover saturate-[0.76] transition duration-500 group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className="block p-5">
                    <span className="block text-xl font-semibold text-stone-950">
                      {category.name}
                    </span>
                    <span className="mt-2 block text-base leading-7 text-stone-600">
                      {category.description}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-5 py-10 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
          {[
            ["DBS and insurance", "Clear checks are visible before booking."],
            ["Book for family", "Make visits for a parent, partner or client."],
            ["Care aware", "Filter for reduced mobility, dementia and postnatal needs."],
          ].map(([title, copy]) => (
            <div
              key={title}
              className="rounded-[28px] bg-white p-6 text-stone-900 shadow-sm ring-1 ring-stone-200"
            >
              <p className="text-xl font-semibold">{title}</p>
              <p className="mt-2 text-base leading-7 text-stone-600">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 py-12 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase text-brand-800">
                Available now
              </p>
              <h2 className="mt-2 text-4xl font-semibold leading-tight text-stone-950">
                Practitioners near you
              </h2>
              <p className="mt-3 max-w-2xl text-lg leading-8 text-stone-700">
                {results.length}{" "}
                {results.length === 1 ? "person" : "people"} to choose from
                {postcodeLocation ? " near you" : ""}.
              </p>
            </div>
            {postcodeUnknown ? (
              <p className="max-w-md rounded-2xl bg-taupe-50 p-4 text-sm font-medium text-stone-700 ring-1 ring-taupe-100">
                We do not recognise that postcode yet. Showing top rated
                practitioners instead.
              </p>
            ) : null}
          </div>

          {results.length ? (
            <div className="mt-7 grid gap-6 lg:grid-cols-3">
              {results.map(({ practitioner, distance }) => (
                <PractitionerCard
                  key={practitioner.id}
                  practitioner={practitioner}
                  distance={distance}
                />
              ))}
            </div>
          ) : (
            <div className="mt-7 rounded-[28px] bg-white p-8 text-lg text-stone-700 shadow-soft ring-1 ring-stone-200/80">
              No practitioners are showing for that postcode and service just
              now. Try a nearby postcode prefix or clear the filter.
            </div>
          )}
        </div>
      </section>

      <section id="how-it-works" className="px-5 py-14 sm:px-8">
        <div className="mx-auto max-w-6xl rounded-[36px] bg-white p-6 shadow-soft ring-1 ring-stone-200/80 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-sm font-semibold uppercase text-brand-800">
                How it works
              </p>
              <h2 className="mt-2 text-4xl font-semibold leading-tight text-stone-950">
                Simple enough for a stressful week
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ["1", "Choose a service and postcode."],
                ["2", "Pick someone by reviews, skills and checks."],
                ["3", "Choose a time and confirm the visit."],
              ].map(([number, copy]) => (
                <div key={number} className="rounded-3xl bg-stone-50 p-5">
                  <p className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 font-semibold text-brand-900">
                    {number}
                  </p>
                  <p className="mt-5 text-lg font-medium leading-8 text-stone-900">
                    {copy}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
