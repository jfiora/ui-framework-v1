"use client";

import { useState } from "react";
import { GroupedList, LargeTitle, Segmented, cn } from "@launchkit/ui";
import { BellIcon, CloudIcon, HandIcon, MoonIcon } from "./icons";

const sidebar = ["Today", "Journal", "Photos", "Places", "Settings"];

/** Ejemplo de app web Cupertino: sidebar translúcida + contenido con listas agrupadas. */
export function SettingsApp() {
  const [section, setSection] = useState("Settings");
  const [range, setRange] = useState("Week");
  const [notify, setNotify] = useState(true);
  const [dark, setDark] = useState(false);
  const [sync, setSync] = useState(true);

  return (
    <div data-theme={dark ? "cupertino-dark" : "cupertino"} className="flex min-h-screen bg-bg text-ink">
      <aside className="hidden w-60 shrink-0 border-r border-line bg-surface-2/60 p-3 backdrop-blur-xl md:block">
        <p className="px-2 pt-8 pb-2 text-[11px] font-semibold text-ink-muted">LUMEN</p>
        <nav className="space-y-0.5">
          {sidebar.map((s) => (
            <button
              key={s}
              onClick={() => setSection(s)}
              className={cn("flex w-full items-center rounded-[7px] px-2 py-1.5 text-left text-[13px] font-medium", s === section ? "bg-brand text-on-brand" : "text-ink hover:bg-ink/5")}
            >
              {s}
            </button>
          ))}
        </nav>
      </aside>

      <main className="mx-auto w-full max-w-2xl pt-10 pb-20">
        <LargeTitle subtitle="Account">{section}</LargeTitle>
        <div className="px-4 pt-2 pb-6"><Segmented options={["Day", "Week", "Month"]} value={range} onChange={setRange} /></div>

        <div className="space-y-8">
          <GroupedList
            rows={[{ id: "me", label: "Sol Fernández", subtitle: "Lumen Plus · sol@lumen.app", href: "#", icon: <span className="text-[13px] font-semibold">SF</span>, iconBg: "#8e8e93" }]}
          />
          <GroupedList
            header="Preferences"
            footer="Reminders arrive once a day, at the time you usually write."
            rows={[
              { id: "n", label: "Daily reminder", icon: <BellIcon />, iconBg: "#ff3b30", toggle: { checked: notify, onChange: setNotify } },
              { id: "d", label: "Dark appearance", icon: <MoonIcon />, iconBg: "#5856d6", toggle: { checked: dark, onChange: setDark } },
              { id: "s", label: "Sync", icon: <CloudIcon />, iconBg: "#007aff", toggle: { checked: sync, onChange: setSync } },
              { id: "p", label: "Privacy & Security", icon: <HandIcon />, iconBg: "#34c759", detail: "Face ID", href: "#" },
            ]}
          />
          <GroupedList
            header="Data"
            rows={[
              { id: "e", label: "Export entries", detail: `${range} · 214`, href: "#" },
              { id: "x", label: "Delete all entries", destructive: true, href: "#" },
            ]}
          />
        </div>
      </main>
    </div>
  );
}
