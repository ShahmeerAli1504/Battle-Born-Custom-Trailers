import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/Sections";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects the information you share with us through our website, forms and Facebook / Instagram lead ads.`,
  path: "/privacy-policy",
});

/** Update this date whenever the policy text changes. */
const EFFECTIVE_DATE = "December 17, 2026";

const sections = [
  { id: "collect", title: "Information we collect" },
  { id: "use", title: "How we use your information" },
  { id: "share", title: "How we share information" },
  { id: "communications", title: "Calls, texts & emails" },
  { id: "retention", title: "How long we keep it" },
  { id: "security", title: "How we protect it" },
  { id: "choices", title: "Your choices & rights" },
  { id: "children", title: "Children's privacy" },
  { id: "changes", title: "Changes to this policy" },
  { id: "contact", title: "Contact us" },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        crumb="Privacy Policy"
        path="/privacy-policy"
        eyebrow="Legal"
        title="Privacy Policy"
        lede={
          <>
            Your trust matters to us. This policy explains what information {site.name} collects when you contact us, fill out a form or respond to
            one of our ads — and how we use and protect it.
          </>
        }
      />

      <section className="section">
        <div className="wrap legal">
          <aside className="legal-toc" aria-label="On this page">
            <span className="eyebrow">On this page</span>
            <ol>
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ol>
          </aside>

          <article className="legal-body">
            <p className="legal-date">Effective date: {EFFECTIVE_DATE}</p>
            <p>
              {site.name} (&ldquo;Battle Born,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo; or &ldquo;our&rdquo;) is a custom food trailer builder based in{" "}
              {site.region}. This Privacy Policy applies to information we collect through our website at{" "}
              <Link href="/">{site.url.replace(/^https?:\/\//, "")}</Link>, our online forms and trailer builder, our social media pages, and our lead
              generation ads on Facebook and Instagram (Meta). By submitting your information to us, you agree to the practices described here.
            </p>

            <h2 id="collect">1. Information we collect</h2>
            <h3>Information you give us</h3>
            <p>When you request a quote, fill out a lead form, use our trailer builder or contact us, we may collect:</p>
            <ul>
              <li>
                <b>Contact details</b> — your name, phone number and email address.
              </li>
              <li>
                <b>Business details</b> — your business name, type of food or menu concept, and preferred language.
              </li>
              <li>
                <b>Trailer inquiry details</b> — the services you&apos;re interested in, trailer size, equipment and layout choices, budget range,
                timeline, financing interest, designs you create in our builder, and any notes or messages you send us.
              </li>
              <li>
                <b>How you heard about us</b> — for example, a referral, Instagram, Facebook or Google.
              </li>
            </ul>

            <h3>Facebook &amp; Instagram lead ads</h3>
            <p>
              When you submit a lead form in one of our ads on Facebook or Instagram, Meta shares the answers you provide in that form with us — such as
              your name, phone number, email address and your answers about your food trailer inquiry. Meta may pre-fill some fields from your profile;
              you can review and edit them before you submit. We only receive what you choose to submit in the form. Meta&apos;s own handling of your
              data is governed by{" "}
              <a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer">
                Meta&apos;s Privacy Policy
              </a>
              .
            </p>

            <h3>Information collected automatically</h3>
            <p>
              Like most websites, our hosting provider automatically records basic technical information when you visit, such as your IP address,
              browser type, device type, pages viewed and the date and time of your visit. We use this to keep the site secure and working properly. We
              may also use advertising tools from Meta to measure how our ads perform.
            </p>

            <h2 id="use">2. How we use your information</h2>
            <p>We use the information we collect to:</p>
            <ul>
              <li>Respond to your inquiry and contact you about your food trailer project.</li>
              <li>Prepare quotes, estimates, designs and build proposals.</li>
              <li>Schedule consultations and provide customer service and support.</li>
              <li>Help you explore financing, permitting and business-launch guidance you ask about.</li>
              <li>Send you follow-ups and updates about our trailers and services (you can opt out at any time).</li>
              <li>Improve our website, services and advertising.</li>
              <li>Protect against fraud and spam, and meet our legal obligations.</li>
            </ul>

            <h2 id="share">3. How we share information</h2>
            <p>
              <b className="text-bone">We do not sell, rent or trade your personal information.</b> We only share it in these limited cases:
            </p>
            <ul>
              <li>
                <b>Service providers</b> who help us run our business — such as website hosting, email delivery and advertising platforms — and who may
                only use your information to provide those services to us.
              </li>
              <li>
                <b>Partners you ask us to involve</b>, such as a financing provider, with your permission.
              </li>
              <li>
                <b>Legal reasons</b> — when required by law, or to protect our rights, our customers or the public.
              </li>
              <li>
                <b>Business transfers</b> — if our business is ever sold or merged, customer information may transfer to the new owner under this same
                policy.
              </li>
            </ul>

            <h2 id="communications">4. Calls, texts &amp; emails</h2>
            <p>
              When you submit your phone number or email through our website or a lead ad, you agree that our team may contact you by phone call, text
              message or email about your inquiry. Message and data rates may apply. You can ask us to stop at any time — reply <b>STOP</b> to a text,
              use the unsubscribe link in an email, or simply tell us — and we&apos;ll honor your request. We never share your phone number with third
              parties for their own marketing.
            </p>

            <h2 id="retention">5. How long we keep it</h2>
            <p>
              We keep your information for as long as needed to respond to your inquiry, complete your build, provide ongoing support, and meet legal,
              tax and accounting requirements. When it&apos;s no longer needed, we delete it or keep it in a form that no longer identifies you.
            </p>

            <h2 id="security">6. How we protect it</h2>
            <p>
              We use reasonable administrative, technical and physical safeguards to protect your information, including encrypted (HTTPS) connections
              on our website and limiting access to our team. No method of transmission or storage is 100% secure, so we can&apos;t guarantee absolute
              security, but we take protecting your information seriously.
            </p>

            <h2 id="choices">7. Your choices &amp; rights</h2>
            <p>You can contact us at any time to:</p>
            <ul>
              <li>Ask what personal information we have about you.</li>
              <li>Correct or update your information.</li>
              <li>Ask us to delete your information.</li>
              <li>Opt out of marketing calls, texts or emails.</li>
            </ul>
            <p>
              Nevada residents may also submit a request directing us not to sell their personal information; as noted above, we do not sell personal
              information. Depending on where you live, you may have additional rights under your state&apos;s privacy laws, and we will honor them as
              required. We may need to verify your identity before completing a request.
            </p>

            <h2 id="children">8. Children&apos;s privacy</h2>
            <p>
              Our services are intended for adults. We do not knowingly collect personal information from children under 13. If you believe a child has
              given us information, please contact us and we will delete it.
            </p>

            <h2 id="changes">9. Changes to this policy</h2>
            <p>
              We may update this Privacy Policy from time to time. When we do, we&apos;ll post the new version on this page and update the effective date
              above.
            </p>

            <h2 id="contact">10. Contact us</h2>
            <p>Questions about this policy or your information? Reach out — we&apos;re happy to help. Hablamos Español.</p>
            <div className="legal-contact">
              <div>
                <span className="legal-label">Business</span>
                <b className="text-bone">{site.name}</b>
                <span>{site.region}, USA</span>
              </div>
              <div>
                <span className="legal-label">Email</span>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </div>
              <div>
                <span className="legal-label">Phone</span>
                {site.people.map((p) => (
                  <a key={p.tel} href={`tel:${p.tel}`}>
                    {p.name.split(" ")[0]} · {p.phone}
                  </a>
                ))}
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
