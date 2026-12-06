import { GroupedList, LargeTitle } from "@launchkit/ui";

/** Mini UI de la app para mostrar dentro del PhoneFrame. */
export function JournalPreview() {
  return (
    <div className="flex h-full flex-col gap-5 bg-bg text-left">
      <LargeTitle subtitle="Saturday, Dec 6">Today</LargeTitle>
      <div className="mx-4 rounded-[12px] bg-surface p-4">
        <p className="text-[13px] font-semibold text-brand-strong">MORNING PAGES</p>
        <p className="mt-1 text-[17px] leading-[22px] font-semibold tracking-[-0.43px] text-ink">Slept well, long walk planned.</p>
        <p className="mt-1 text-[15px] leading-5 tracking-[-0.23px] text-ink-muted">Coffee with Ana at 10. Finish the deck before lunch.</p>
      </div>
      <GroupedList
        header="This week"
        rows={[
          { id: "1", label: "Friday", subtitle: "Shipped the release", href: "#" },
          { id: "2", label: "Thursday", subtitle: "Rainy, stayed in", href: "#" },
          { id: "3", label: "Wednesday", subtitle: "Dinner at Lu's", href: "#" },
        ]}
      />
    </div>
  );
}
