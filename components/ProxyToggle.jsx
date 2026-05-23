export default function ProxyToggle({
  isProxy,
  onProxyChange,
  recipientName,
  onRecipientNameChange,
}) {
  return (
    <div className="rounded-2xl bg-stone-50 p-4 ring-1 ring-stone-200 sm:p-5">
      <label className="flex cursor-pointer items-center justify-between gap-4">
        <span className="text-base font-medium text-stone-800">
          Booking for someone else?
        </span>
        <span className="relative inline-flex h-8 w-14 items-center">
          <input
            type="checkbox"
            checked={isProxy}
            onChange={(event) => onProxyChange(event.target.checked)}
            className="peer sr-only"
          />
          <span className="absolute inset-0 rounded-full bg-stone-300 transition peer-checked:bg-brand-800" />
          <span className="absolute left-1 h-6 w-6 rounded-full bg-white shadow transition peer-checked:translate-x-6" />
        </span>
      </label>

      {isProxy ? (
        <label className="mt-4 block">
          <span className="mb-2 block text-sm font-medium text-stone-700">
            Who&apos;s this for?
          </span>
          <input
            value={recipientName}
            onChange={(event) => onRecipientNameChange(event.target.value)}
            placeholder="Their name"
            className="tap-target w-full rounded-xl border-0 bg-white px-4 py-3 text-stone-900 shadow-sm ring-1 ring-stone-200 placeholder:text-stone-400 focus:ring-2 focus:ring-brand-800"
          />
        </label>
      ) : null}
    </div>
  );
}
