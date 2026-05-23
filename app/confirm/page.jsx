"use client";

import { useState } from "react";
import Link from "next/link";

const bookingStorageKey = "mobileMomentsBooking";

function readStoredBooking() {
  if (typeof window === "undefined") {
    return null;
  }

  const storedBooking = window.sessionStorage.getItem(bookingStorageKey);

  if (!storedBooking) {
    return null;
  }

  try {
    return JSON.parse(storedBooking);
  } catch {
    return null;
  }
}

export default function ConfirmPage() {
  const [booking] = useState(readStoredBooking);

  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-8 sm:px-8">
      <section className="w-full max-w-2xl rounded-2xl bg-white p-6 text-center shadow-soft sm:p-10">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand-50 text-brand-800">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-10 w-10"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>

        <h1 className="mt-6 text-4xl font-medium leading-tight text-stone-950">
          You&apos;re booked in
        </h1>

        {booking ? (
          <div className="mx-auto mt-6 max-w-xl space-y-3 text-left text-lg leading-8 text-stone-700">
            <p>
              {booking.practitioner.firstName} will visit on{" "}
              {booking.visit.dayLabel}, {booking.visit.dateLabel} at{" "}
              {booking.visit.time}.
            </p>
            <p>
              {booking.service.name} &middot; {booking.service.durationMins}{" "}
              mins &middot; &pound;{booking.service.priceFrom}
            </p>
            <p>At: {booking.customer.address}</p>

            {booking.proxy.isProxy ? (
              <div className="mt-5 rounded-2xl bg-taupe-50 p-4">
                <p>
                  This booking was made for {booking.proxy.recipientName}.
                </p>
                <p>We&apos;ll keep you updated.</p>
              </div>
            ) : null}
          </div>
        ) : (
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-stone-700">
            No booking to show yet. You can start again whenever you are ready.
          </p>
        )}

        <Link
          href="/"
          className="tap-target mt-8 inline-flex items-center justify-center rounded-full bg-brand-800 px-6 text-base font-semibold text-white shadow-sm transition hover:bg-brand-900"
        >
          Book another visit
        </Link>
      </section>
    </main>
  );
}
