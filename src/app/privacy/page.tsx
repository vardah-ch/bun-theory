import type { Metadata } from "next";
import { Nav } from "@/components/layout/Nav";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Bun Theory collects, uses and protects the details you give us when you order.",
  alternates: { canonical: "/privacy" },
};

const updated = "6 December 2026";

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-3xl px-5 pb-28 pt-36 md:px-10">
        <p className="type-annot text-fire">Legal</p>
        <h1 className="type-display mt-4 text-7xl leading-[0.9] text-cream md:text-8xl">Privacy</h1>
        <p className="type-annot mt-4 text-cream/50">Last updated {updated}</p>
        <div className="mt-12 space-y-10 text-base leading-relaxed text-cream/75">
          <section>
            <h2 className="type-display text-3xl text-cream">What we collect</h2>
            <div className="mt-3 space-y-3">
            <p>When you order, we collect your name, phone number, email address (optional), delivery address for delivery orders, and the items you choose.</p>
            <p>Card payments are handled by our payment provider. We do not store full card numbers on our servers.</p>
            <p>If you leave a review, we keep your name and the text of your review. Reviews are checked before they appear on the site.</p>
            <p>If you subscribe to the newsletter, we keep your email address.</p>
            </div>
          </section>
          <section>
            <h2 className="type-display text-3xl text-cream">Storage in your browser</h2>
            <div className="mt-3 space-y-3">
            <p>Your cart, recent orders and saved delivery details are kept in your browser's local storage, so they are still there on your next visit. This information stays on your device unless you place an order.</p>
            </div>
          </section>
          <section>
            <h2 className="type-display text-3xl text-cream">How we use your details</h2>
            <div className="mt-3 space-y-3">
            <p>We use your details to prepare, deliver and confirm your order, and to contact you about it.</p>
            <p>We use your email address to send new-menu updates only if you subscribed. Every email has an unsubscribe link.</p>
            </div>
          </section>
          <section>
            <h2 className="type-display text-3xl text-cream">Cookies</h2>
            <div className="mt-3 space-y-3">
            <p>We use one login cookie for the team that runs the kitchen. We do not use advertising or tracking cookies.</p>
            </div>
          </section>
          <section>
            <h2 className="type-display text-3xl text-cream">Who we share it with</h2>
            <div className="mt-3 space-y-3">
            <p>We share your details only with the services needed to take and deliver your order, such as the payment provider. We do not sell your personal information.</p>
            </div>
          </section>
          <section>
            <h2 className="type-display text-3xl text-cream">How long we keep it</h2>
            <div className="mt-3 space-y-3">
            <p>We keep order records for as long as needed for accounting and tax, then delete them. Newsletter addresses are kept until you unsubscribe.</p>
            </div>
          </section>
          <section>
            <h2 className="type-display text-3xl text-cream">Your choices</h2>
            <div className="mt-3 space-y-3">
            <p>You can ask to see, correct or delete your details. Use the contact details in the footer of this site.</p>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
