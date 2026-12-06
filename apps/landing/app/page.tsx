import { CtaBanner, FeatureGrid, Footer, Hero, List, Logo, Nav, ProductShot, Section, StatTile } from "@launchkit/ui";
import { ThemePicker } from "@/components/theme-picker";
import { product } from "@/product.config";

const leaders = [
  { id: "1", name: "Sofía M.", meta: "42-day streak", value: "8.8K", delta: 12.4 },
  { id: "2", name: "Tomás R.", meta: "31-day streak", value: "6.3K", delta: 4.1 },
  { id: "3", name: "Lu P.", meta: "12-day streak", value: "4.8K", delta: -2 },
];

export default function Home() {
  const logo = <Logo name={product.name} />;
  return (
    <>
      <Nav
        logo={logo}
        links={[{ label: "Features", href: "#features" }, { label: "Leaderboard", href: "#social" }, { label: "Pricing", href: "#cta" }]}
        signIn={{ label: "Sign in", href: "/app" }}
        cta={{ label: "Get started", href: "/app" }}
      />
      <main>
        <Hero
          badge="Now on iOS & Android"
          title={product.tagline}
          subtitle={product.description}
          primary={{ label: "Start for free", href: "/app" }}
          secondary={{ label: "Download app", href: "#cta" }}
        >
          <ProductShot>
            <div className="grid gap-3 rounded-lg bg-bg p-4 text-left sm:grid-cols-3">
              <StatTile label="This week" value="5/7" delta={12.4} hint="vs last week" />
              <StatTile label="Streak" value="42 days" />
              <StatTile label="Rank" value="#3" delta={-2} />
            </div>
          </ProductShot>
        </Hero>

        <Section id="features" eyebrow="Why orbit" title="never miss a day again" subtitle="The only habit app that's actually social.">
          <FeatureGrid
            items={[
              { eyebrow: "Leaderboard", title: "climb past your friends", body: "Weekly ranks reset every Monday." },
              { eyebrow: "Feed", title: "see what others are doing", body: "Follow people, copy their routines." },
              { eyebrow: "Alerts", title: "nudges, not nagging", body: "One reminder, at the right moment." },
            ]}
          />
        </Section>

        <Section id="social" eyebrow="Leaderboard" title="this week's legends">
          <div className="max-w-xl"><List ranked items={leaders} /></div>
        </Section>

        <div id="cta">
          <CtaBanner title="start your streak today." subtitle="Free forever for personal use." primary={{ label: "Start for free", href: "/app" }} />
        </div>
      </main>
      <Footer
        logo={logo}
        tagline={product.tagline}
        columns={[
          { title: "Product", links: [{ label: "Features", href: "#features" }, { label: "Pricing", href: "#cta" }] },
          { title: "Company", links: [{ label: "About", href: "#" }, { label: "Blog", href: "#" }] },
          { title: "Legal", links: [{ label: "Terms", href: "#" }, { label: "Privacy", href: "#" }] },
        ]}
        legal={`© ${product.name}`}
      />
      <ThemePicker initial={product.theme} />
    </>
  );
}
