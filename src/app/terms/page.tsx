import type { Metadata } from "next";
import { Nav } from "@/components/layout/Nav";

export const metadata: Metadata = {
  title: "Terms",
  description: "The terms for ordering from Bun Theory and using this website.",
  alternates: { canonical: "/terms" },
};

const updated = "6 December 2026";

export default function TermsPage() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-3xl px-5 pb-28 pt-36 md:px-10">
        <p className="type-annot text-fire">Legal</p>
        <h1 className="type-display mt-4 text-7xl leading-[0.9] text-cream md:text-8xl">Terms</h1>
        <p className="type-annot mt-4 text-cream/50">Last updated {updated}</p>
        <div className="mt-12 space-y-10 text-base leading-relaxed text-cream/75">
          <section>
            <h2 className="type-display text-3xl text-cream">About these terms</h2>
            <div className="mt-3 space-y-3">
            <p>These terms apply when you place an order or use this website.</p>
            <p>Bun Theory is sample content for a demo site. Menu items, prices and business details are not real.</p>
            </div>
          </section>
          <section>
            <h2 className="type-display text-3xl text-cream">Orders and prices</h2>
            <div className="mt-3 space-y-3">
            <p>Prices are shown on the menu and at checkout. Your order is confirmed once you see the final total and place it.</p>
            </div>
          </section>
          <section>
            <h2 className="type-display text-3xl text-cream">Delivery and pickup</h2>
            <div className="mt-3 space-y-3">
            <p>Delivery times and fees are estimates. Delivery is only available in the zones shown at checkout.</p>
            </div>
          </section>
          <section>
            <h2 className="type-display text-3xl text-cream">Changes and problems</h2>
            <div className="mt-3 space-y-3">
            <p>If you need to change or cancel an order, contact us as soon as possible. If your order is wrong or missing something, tell us and we will tell you what we can do.</p>
            </div>
          </section>
          <section>
            <h2 className="type-display text-3xl text-cream">Allergies</h2>
            <div className="mt-3 space-y-3">
            <p>Our kitchen handles nuts, dairy, gluten, sesame and other allergens. Tell us about any allergy before you order. We cannot guarantee that any dish is free from traces of allergens.</p>
            </div>
          </section>
          <section>
            <h2 className="type-display text-3xl text-cream">Reviews</h2>
            <div className="mt-3 space-y-3">
            <p>Reviews must be honest and must not contain abusive, false or personal information about other people. We may remove reviews that break this rule.</p>
            </div>
          </section>
          <section>
            <h2 className="type-display text-3xl text-cream">Using this website</h2>
            <div className="mt-3 space-y-3">
            <p>Please do not try to break, copy in bulk or misuse this website.</p>
            </div>
          </section>
          <section>
            <h2 className="type-display text-3xl text-cream">Changes to these terms</h2>
            <div className="mt-3 space-y-3">
            <p>We may update these terms. The date at the top of the page shows the latest version.</p>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
