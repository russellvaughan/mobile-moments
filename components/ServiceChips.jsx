import { categories } from "@/data/seed";

export default function ServiceChips({ selectedCategory, onSelect }) {
  return (
    <div className="flex flex-wrap gap-3" aria-label="Service categories">
      {categories.map((category) => {
        const selected = selectedCategory === category.id;

        return (
          <button
            key={category.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onSelect(selected ? "" : category.id)}
            className={[
              "tap-target rounded-full px-5 text-base font-semibold transition",
              selected
                ? "bg-brand-800 text-white shadow-sm"
                : "bg-white text-stone-800 ring-1 ring-stone-200 hover:bg-brand-50",
            ].join(" ")}
          >
            {category.name}
          </button>
        );
      })}
    </div>
  );
}
