import Link from "next/link";
import { Badge, Button, Card, Eyebrow, Field, Input, List, Logo, StatTile, Toast } from "@launchkit/ui";
import { ThemePicker } from "@/components/theme-picker";
import { product } from "@/product.config";

/** Ejemplo de pantalla de app web: header, stats, lista principal, un solo CTA primario. */
export default function Dashboard() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-8">
      <header className="flex items-center justify-between">
        <Link href="/"><Logo name={product.name} /></Link>
        <Button variant="secondary" size="sm">Settings</Button>
      </header>

      <div className="mt-12 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow muted>Saturday, Dec 6</Eyebrow>
          <h1 className="mt-2 font-display text-[34px] leading-[1.05] tracking-[-1px]">Good morning, Sol</h1>
        </div>
        <Button>Log today</Button>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <StatTile label="This week" value="5/7" delta={12.4} hint="vs last week" />
        <StatTile label="Streak" value="42 days" />
        <StatTile label="Rank" value="#3" delta={-2} />
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-[1.4fr_1fr]">
        <section>
          <div className="mb-3 flex items-center gap-2"><h2 className="text-xl font-semibold tracking-[-0.3px]">Leaderboard</h2><Badge dot>Live</Badge></div>
          <List ranked items={[
            { id: "1", name: "Sofía M.", meta: "42-day streak", value: "8.8K", delta: 12.4 },
            { id: "2", name: "Tomás R.", meta: "31-day streak", value: "6.3K", delta: 4.1 },
            { id: "3", name: "Lu P.", meta: "12-day streak", value: "4.8K", delta: -2 },
            { id: "4", name: "Juan C.", meta: "9-day streak", value: "3.1K", delta: 0.8 },
          ]} />
        </section>
        <Card>
          <h2 className="text-xl font-semibold tracking-[-0.3px]">Invite a friend</h2>
          <p className="mt-1 text-sm text-ink-muted">Streaks are easier together.</p>
          <div className="mt-5 flex flex-col gap-3">
            <Field label="Email" help="We'll send them one invite. No spam."><Input type="email" placeholder="friend@email.com" /></Field>
            <Button variant="secondary">Send invite</Button>
          </div>
        </Card>
      </div>

      <div className="mt-10"><Toast>Streak saved. 43 days</Toast></div>
      <ThemePicker initial={product.theme} />
    </div>
  );
}
