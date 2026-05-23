"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import ProxyToggle from "./ProxyToggle";

const dayKeys = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
const proxyStorageKey = "mobileMomentsProxy";
const bookingStorageKey = "mobileMomentsBooking";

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

function minutesFromTime(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function timeFromMinutes(totalMinutes) {
  const hours = String(Math.floor(totalMinutes / 60)).padStart(2, "0");
  const minutes = String(totalMinutes % 60).padStart(2, "0");
  return `${hours}:${minutes}`;
}

function formatShortDate(date) {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(date);
}

function formatLongDate(dateString) {
  const date = new Date(`${dateString}T12:00:00`);
  return {
    day: new Intl.DateTimeFormat("en-GB", { weekday: "long" }).format(date),
    date: new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date),
  };
}

function getNextAvailableDates(availability) {
  return Array.from({ length: 14 }, (_, index) => {
    const date = new Date();
    date.setHours(12, 0, 0, 0);
    date.setDate(date.getDate() + index);

    const key = dayKeys[date.getDay()];
    const dayAvailability = availability[key];

    if (!dayAvailability?.open) {
      return null;
    }

    return {
      key,
      date,
      iso: date.toISOString().slice(0, 10),
      availability: dayAvailability,
    };
  }).filter(Boolean);
}

function getTimeSlots(dayAvailability, durationMins) {
  if (!dayAvailability?.open) {
    return [];
  }

  const start = minutesFromTime(dayAvailability.start);
  const end = minutesFromTime(dayAvailability.end);
  const slots = [];

  for (let slot = start; slot + durationMins <= end; slot += 60) {
    slots.push(timeFromMinutes(slot));
  }

  return slots;
}

function StepPill({ number, active, done, children }) {
  return (
    <div
      className={[
        "flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium",
        active
          ? "bg-brand-800 text-white"
          : done
            ? "bg-brand-50 text-brand-800"
            : "bg-white text-stone-500",
      ].join(" ")}
    >
      <span
        className={[
          "flex h-6 w-6 items-center justify-center rounded-full text-xs",
          active ? "bg-white text-brand-800" : "bg-stone-100 text-stone-600",
        ].join(" ")}
      >
        {done ? "\u2713" : number}
      </span>
      <span>{children}</span>
    </div>
  );
}

export default function BookingForm({
  practitioner,
  services,
  initialServiceId,
}) {
  const router = useRouter();
  const fallbackService = services.find(
    (service) => service.id === initialServiceId,
  );
  const storedProxy = useMemo(() => readStoredProxy(), []);
  const [step, setStep] = useState(fallbackService ? 2 : 1);
  const [selectedServiceId, setSelectedServiceId] = useState(
    fallbackService?.id ?? "",
  );
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [isProxy, setIsProxy] = useState(storedProxy.isProxy);
  const [recipientName, setRecipientName] = useState(
    storedProxy.recipientName,
  );
  const [details, setDetails] = useState({
    name: "",
    address: "",
    postcode: "",
    notes: "",
    sendUpdates: true,
  });

  const selectedService = services.find(
    (service) => service.id === selectedServiceId,
  );

  const availableDates = useMemo(() => {
    return getNextAvailableDates(practitioner.availability);
  }, [practitioner.availability]);

  const selectedDateData = availableDates.find(
    (availableDate) => availableDate.iso === selectedDate,
  );

  const timeSlots = selectedService
    ? getTimeSlots(selectedDateData?.availability, selectedService.durationMins)
    : [];

  useEffect(() => {
    window.sessionStorage.setItem(
      proxyStorageKey,
      JSON.stringify({ isProxy, recipientName }),
    );
  }, [isProxy, recipientName]);

  function updateDetails(field, value) {
    setDetails((current) => ({ ...current, [field]: value }));
  }

  function chooseService(serviceId) {
    setSelectedServiceId(serviceId);
    setSelectedDate("");
    setSelectedTime("");
  }

  function confirmBooking() {
    if (!selectedService || !selectedDate || !selectedTime) {
      return;
    }

    const dateParts = formatLongDate(selectedDate);
    const finalBooking = {
      practitioner: {
        id: practitioner.id,
        name: practitioner.name,
        firstName: practitioner.name.split(" ")[0],
        town: practitioner.town,
      },
      service: selectedService,
      visit: {
        date: selectedDate,
        dayLabel: dateParts.day,
        dateLabel: dateParts.date,
        time: selectedTime,
      },
      proxy: {
        isProxy,
        recipientName: isProxy ? recipientName : "",
        sendUpdates: isProxy ? details.sendUpdates : false,
      },
      customer: isProxy
        ? {
            address: details.address,
            postcode: details.postcode,
            notes: details.notes,
          }
        : {
            name: details.name,
            address: details.address,
            postcode: details.postcode,
            notes: details.notes,
          },
    };

    window.sessionStorage.setItem(
      bookingStorageKey,
      JSON.stringify(finalBooking),
    );
    console.log("Mobile Moments booking", finalBooking);
    router.push("/confirm");
  }

  const canContinueFromService = Boolean(selectedService);
  const canContinueFromTime = Boolean(selectedDate && selectedTime);
  const canConfirm = isProxy
    ? Boolean(recipientName.trim() && details.address.trim() && details.postcode.trim())
    : Boolean(
        details.name.trim() &&
          details.address.trim() &&
          details.postcode.trim(),
      );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        <StepPill number="1" active={step === 1} done={step > 1}>
          Service
        </StepPill>
        <StepPill number="2" active={step === 2} done={step > 2}>
          Time
        </StepPill>
        <StepPill number="3" active={step === 3} done={false}>
          Details
        </StepPill>
      </div>

      {step === 1 ? (
        <section className="space-y-5">
          <div>
            <p className="text-sm font-medium text-brand-800">Step 1</p>
            <h1 className="mt-1 text-3xl font-medium leading-tight text-stone-950">
              Choose your service
            </h1>
          </div>

          <div className="space-y-3">
            {services.map((service) => {
              const selected = selectedServiceId === service.id;

              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => chooseService(service.id)}
                  className={[
                    "w-full rounded-2xl bg-white p-5 text-left shadow-soft transition",
                    selected
                      ? "ring-2 ring-brand-800"
                      : "hover:shadow-md focus-visible:ring-2 focus-visible:ring-brand-800",
                  ].join(" ")}
                >
                  <span className="block text-xl font-medium text-stone-900">
                    {service.name}
                  </span>
                  <span className="mt-2 block text-stone-600">
                    {service.durationMins} mins &middot; from &pound;
                    {service.priceFrom}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            disabled={!canContinueFromService}
            onClick={() => setStep(2)}
            className="tap-target inline-flex w-full items-center justify-center rounded-full bg-brand-800 px-6 text-base font-medium text-white shadow-sm transition hover:bg-brand-900 disabled:cursor-not-allowed disabled:bg-stone-300 sm:w-auto"
          >
            Choose a time
          </button>
        </section>
      ) : null}

      {step === 2 ? (
        <section className="space-y-6">
          <div>
            <p className="text-sm font-medium text-brand-800">Step 2</p>
            <h1 className="mt-1 text-3xl font-medium leading-tight text-stone-950">
              Choose a time
            </h1>
            {selectedService ? (
              <p className="mt-3 text-stone-600">
                {selectedService.name}, {selectedService.durationMins} mins
              </p>
            ) : null}
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {availableDates.map((availableDate) => {
              const selected = selectedDate === availableDate.iso;

              return (
                <button
                  key={availableDate.iso}
                  type="button"
                  onClick={() => {
                    setSelectedDate(availableDate.iso);
                    setSelectedTime("");
                  }}
                  className={[
                    "tap-target rounded-2xl bg-white px-4 py-3 text-left shadow-soft transition",
                    selected
                      ? "ring-2 ring-brand-800"
                      : "hover:shadow-md focus-visible:ring-2 focus-visible:ring-brand-800",
                  ].join(" ")}
                >
                  <span className="block font-medium text-stone-900">
                    {formatShortDate(availableDate.date)}
                  </span>
                  <span className="text-sm text-stone-600">
                    {availableDate.availability.start} to{" "}
                    {availableDate.availability.end}
                  </span>
                </button>
              );
            })}
          </div>

          {selectedDate ? (
            <div className="space-y-3">
              <h2 className="text-lg font-medium text-stone-900">
                Available times
              </h2>
              {timeSlots.length ? (
                <div className="flex flex-wrap gap-3">
                  {timeSlots.map((slot) => {
                    const selected = selectedTime === slot;

                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTime(slot)}
                        className={[
                          "tap-target rounded-full px-5 text-base font-medium shadow-sm transition",
                          selected
                            ? "bg-brand-800 text-white"
                            : "bg-white text-stone-700 ring-1 ring-stone-200 hover:bg-brand-50",
                        ].join(" ")}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p className="rounded-2xl bg-taupe-50 p-4 text-stone-700">
                  There is not enough time for this service on that day.
                </p>
              )}
            </div>
          ) : null}

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="tap-target inline-flex items-center justify-center rounded-full bg-white px-6 text-base font-medium text-stone-700 shadow-sm transition hover:bg-stone-50"
            >
              Back
            </button>
            <button
              type="button"
              disabled={!canContinueFromTime}
              onClick={() => setStep(3)}
              className="tap-target inline-flex items-center justify-center rounded-full bg-brand-800 px-6 text-base font-medium text-white shadow-sm transition hover:bg-brand-900 disabled:cursor-not-allowed disabled:bg-stone-300"
            >
              Add details
            </button>
          </div>
        </section>
      ) : null}

      {step === 3 ? (
        <section className="space-y-6">
          <div>
            <p className="text-sm font-medium text-brand-800">Step 3</p>
            <h1 className="mt-1 text-3xl font-medium leading-tight text-stone-950">
              Your details
            </h1>
          </div>

          <ProxyToggle
            isProxy={isProxy}
            onProxyChange={setIsProxy}
            recipientName={recipientName}
            onRecipientNameChange={setRecipientName}
          />

          {isProxy ? (
            <p className="rounded-2xl bg-brand-50 p-4 text-stone-700">
              This booking is for {recipientName || "someone else"}.
            </p>
          ) : null}

          <div className="space-y-4 rounded-2xl bg-white p-5 shadow-soft sm:p-6">
            {!isProxy ? (
              <label className="block">
                <span className="mb-2 block font-medium text-stone-800">
                  Your name
                </span>
                <input
                  value={details.name}
                  onChange={(event) => updateDetails("name", event.target.value)}
                  className="tap-target w-full rounded-xl border-0 bg-stone-50 px-4 py-3 text-stone-900 ring-1 ring-stone-200 focus:ring-2 focus:ring-brand-800"
                />
              </label>
            ) : null}

            <label className="block">
              <span className="mb-2 block font-medium text-stone-800">
                {isProxy ? "Recipient address" : "Your address"}
              </span>
              <input
                value={details.address}
                onChange={(event) => updateDetails("address", event.target.value)}
                className="tap-target w-full rounded-xl border-0 bg-stone-50 px-4 py-3 text-stone-900 ring-1 ring-stone-200 focus:ring-2 focus:ring-brand-800"
              />
            </label>

            <label className="block">
              <span className="mb-2 block font-medium text-stone-800">
                {isProxy ? "Recipient postcode" : "Your postcode"}
              </span>
              <input
                value={details.postcode}
                onChange={(event) =>
                  updateDetails("postcode", event.target.value)
                }
                className="tap-target w-full rounded-xl border-0 bg-stone-50 px-4 py-3 text-stone-900 ring-1 ring-stone-200 focus:ring-2 focus:ring-brand-800"
              />
            </label>

            <label className="block">
              <span className="mb-2 block font-medium text-stone-800">
                Notes
              </span>
              <textarea
                value={details.notes}
                onChange={(event) => updateDetails("notes", event.target.value)}
                placeholder={`Anything ${practitioner.name.split(" ")[0]} should know? Access info, mobility needs, a baby in the house, whatever is useful.`}
                rows={4}
                className="w-full rounded-xl border-0 bg-stone-50 px-4 py-3 text-stone-900 ring-1 ring-stone-200 placeholder:text-stone-400 focus:ring-2 focus:ring-brand-800"
              />
            </label>

            {isProxy ? (
              <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-taupe-50 p-4">
                <input
                  type="checkbox"
                  checked={details.sendUpdates}
                  onChange={(event) =>
                    updateDetails("sendUpdates", event.target.checked)
                  }
                  className="mt-1 h-5 w-5 rounded border-stone-300 text-brand-800 focus:ring-brand-800"
                />
                <span className="text-stone-700">
                  Send me updates about this booking
                </span>
              </label>
            ) : null}
          </div>

          {selectedService && selectedDate && selectedTime ? (
            <div className="rounded-2xl bg-brand-50 p-5 text-stone-700">
              <h2 className="text-lg font-medium text-stone-900">Summary</h2>
              <p className="mt-2">
                {practitioner.name.split(" ")[0]} will visit on{" "}
                {formatLongDate(selectedDate).day},{" "}
                {formatLongDate(selectedDate).date} at {selectedTime}.
              </p>
              <p className="mt-1">
                {selectedService.name} &middot; {selectedService.durationMins} mins{" "}
                &middot;{" "}
                &pound;{selectedService.priceFrom}
              </p>
            </div>
          ) : null}

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="tap-target inline-flex items-center justify-center rounded-full bg-white px-6 text-base font-medium text-stone-700 shadow-sm transition hover:bg-stone-50"
            >
              Back
            </button>
            <button
              type="button"
              disabled={!canConfirm}
              onClick={confirmBooking}
              className="tap-target inline-flex items-center justify-center rounded-full bg-brand-800 px-6 text-base font-medium text-white shadow-sm transition hover:bg-brand-900 disabled:cursor-not-allowed disabled:bg-stone-300"
            >
              Confirm visit
            </button>
          </div>
        </section>
      ) : null}
    </div>
  );
}
