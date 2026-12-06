import {
  CuFooter, CuHero, CuHighlights, CuSection, CuStats, CuTile, CuTileGrid, GlobalNav, PhoneFrame, ProductNav, TextLink,
} from "@launchkit/ui";
import { JournalPreview } from "@/components/journal-preview";
import { LockIcon, SparkIcon, SyncIcon } from "@/components/icons";
import { product } from "@/product.config";

const Logo = () => (
  <span className="inline-flex items-center gap-1.5 text-[15px] font-semibold tracking-[-0.02em]">
    <i className="inline-block size-4 rounded-[5px] bg-ink" aria-hidden />
    {product.name}
  </span>
);

export default function Home() {
  return (
    <>
      <GlobalNav
        logo={<Logo />}
        links={[{ label: "Overview", href: "#overview" }, { label: "Features", href: "#features" }, { label: "Privacy", href: "#privacy" }, { label: "Pricing", href: "#pricing" }]}
        cta={{ label: "Download", href: "#pricing" }}
      />
      <ProductNav name={product.name} links={[{ label: "Overview", href: "#overview" }, { label: "Tech Specs", href: "#features" }]} cta={{ label: "Get", href: "#pricing" }} />

      <main>
        <CuHero
          name={product.name}
          headline={product.headline}
          primary={{ label: "Download free", href: "#pricing" }}
          secondary={{ label: "Learn more", href: "#overview" }}
          tone="gray"
        >
          <div className="flex justify-center"><PhoneFrame className="translate-y-6"><JournalPreview /></PhoneFrame></div>
        </CuHero>

        <CuSection id="overview" tone="light" eyebrow="Overview" headline="Write less. Remember more." subhead="Lumen gathers the shape of your day — places, photos, the weather — so a sentence is all it takes.">
          <CuStats items={[
            { value: "10 sec", label: "average time to write a daily entry" },
            { value: "4.9", label: "average rating from 18K reviews" },
            { value: "0", label: "entries we can read. Ever." },
          ]} />
        </CuSection>

        <section className="bg-surface px-3 pb-3" id="features">
          <div className="mx-auto max-w-[1440px] space-y-3">
            <CuTile
              tone="dark"
              eyebrow="Prompts"
              headline="It asks the right question."
              subhead="Gentle prompts that know what kind of day you had."
              primary={{ label: "Try it free", href: "#pricing" }}
              secondary={{ label: "Learn more", href: "#" }}
              media={<div className="h-56 w-full max-w-xl rounded-t-[20px] bg-surface-2" />}
              className="min-h-[560px]"
            />
            <CuTileGrid>
              <CuTile tone="gray" eyebrow="Search" headline="Find any moment." subhead="Search by place, person or feeling." secondary={{ label: "Learn more", href: "#" }} media={<div className="h-44 w-full rounded-t-[20px] bg-surface" />} className="min-h-[480px]" />
              <CuTile tone="gray" eyebrow="Widgets" headline="One glance. One tap." subhead="Write straight from your Home Screen." secondary={{ label: "Learn more", href: "#" }} media={<div className="h-44 w-full rounded-t-[20px] bg-surface" />} className="min-h-[480px]" />
            </CuTileGrid>
          </div>
        </section>

        <CuSection id="privacy" tone="gray" align="left" eyebrow="Privacy" headline={<>Private by design.<br />Not by setting.</>}>
          <CuHighlights items={[
            { icon: <LockIcon />, title: "End-to-end encrypted.", body: "Your entries are locked with a key only your devices have." },
            { icon: <SparkIcon />, title: "On-device intelligence.", body: "Suggestions are computed on your phone, never on our servers." },
            { icon: <SyncIcon />, title: "Sync without a trace.", body: "Pick up on any device. We only ever see encrypted blobs." },
          ]} />
        </CuSection>

        <CuSection id="pricing" tone="light" headline="Start writing today." subhead="Free to use. Lumen Plus adds unlimited photos and themes for $2.99/mo.¹">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            <a href="#" className="inline-flex h-12 items-center rounded-pill bg-brand px-6 text-[17px] text-on-brand">Download free</a>
            <TextLink href="#">Compare plans</TextLink>
          </div>
        </CuSection>
      </main>

      <CuFooter
        notes={["Lumen Plus is billed monthly after a 7-day free trial. Cancel anytime.", "Ratings as of December 2026."]}
        columns={[
          { title: "Product", links: [{ label: "Overview", href: "#overview" }, { label: "Features", href: "#features" }, { label: "Pricing", href: "#pricing" }] },
          { title: "Support", links: [{ label: "Help", href: "#" }, { label: "Contact", href: "#" }] },
          { title: "Company", links: [{ label: "About", href: "#" }, { label: "Careers", href: "#" }] },
          { title: "Legal", links: [{ label: "Privacy Policy", href: "#" }, { label: "Terms", href: "#" }] },
        ]}
        legal={`Copyright © 2026 ${product.name}. All rights reserved.`}
      />
    </>
  );
}
