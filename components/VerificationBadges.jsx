function ShieldIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export default function VerificationBadges({ verifications, compact = false }) {
  const items = [
    verifications?.dbs
      ? { label: compact ? "DBS" : "DBS checked", icon: ShieldIcon }
      : null,
    verifications?.insurance
      ? { label: compact ? "Insured" : "Insured", icon: CheckIcon }
      : null,
    verifications?.qualifications && !compact
      ? { label: "Qualified", icon: CheckIcon }
      : null,
    verifications?.dementiaAwareness && !compact
      ? { label: "Dementia awareness", icon: CheckIcon }
      : null,
    verifications?.disabilityAwareness && !compact
      ? { label: "Disability awareness", icon: CheckIcon }
      : null,
  ].filter(Boolean);

  if (!items.length) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <span
            key={item.label}
            className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3 py-1.5 text-sm font-semibold text-stone-700"
          >
            <Icon />
            {item.label}
          </span>
        );
      })}
    </div>
  );
}
