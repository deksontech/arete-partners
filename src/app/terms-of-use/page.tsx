import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument, type LegalSection } from "@/components/legal/LegalDocument";
import styles from "@/components/legal/legal.module.css";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms that apply when you use the Arete Partners website and its content.",
  alternates: { canonical: "/terms-of-use" },
};

const EFFECTIVE = "19 December 2026";
const EMAIL = "info@aretepartners.com";

const sections: LegalSection[] = [
  {
    id: "acceptance",
    title: "Accepting these terms",
    body: (
      <p>
        These Terms of Use apply to your use of this website and its content. The website is operated by Arete Partners (&ldquo;Arete
        Partners&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;), 463 7th Ave, New York, NY 10018, USA. By using the website, you agree to these terms. If you
        do not agree, please do not use the website.
      </p>
    ),
  },
  {
    id: "eligibility",
    title: "Who may use the website",
    body: (
      <p>
        The website is meant for business users and adults. You must be at least 18 years old, or use the website under the
        supervision of a parent or lawful guardian. If you use the website on behalf of an organisation, you confirm that you are
        authorised to do so.
      </p>
    ),
  },
  {
    id: "information-only",
    title: "Information only, not professional advice",
    body: (
      <>
        <p>
          The website, including our insights, articles, frameworks and case examples, gives general information about our firm and
          our thinking. It is not consulting, legal, financial, tax or other professional advice for your situation, and you should
          not act on it without advice that considers your circumstances.
        </p>
        <p>
          Using the website or contacting us does not create a client relationship. A client relationship begins only when we both
          sign a written engagement letter or agreement, and that agreement then governs our services.
        </p>
      </>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    body: (
      <>
        <p>When you use the website, you agree not to:</p>
        <ul>
          <li>break any law, or infringe anyone&rsquo;s rights, including their privacy or intellectual property;</li>
          <li>submit false, misleading or someone else&rsquo;s information through our forms;</li>
          <li>send spam, malicious code or unlawful, defamatory or offensive content;</li>
          <li>try to gain unauthorised access to the website, its servers or connected systems, or disrupt how they work;</li>
          <li>scrape, copy or harvest content or data from the website by automated means without our written permission; or</li>
          <li>use the website to compete with us by copying our content or design.</li>
        </ul>
        <p>We may block access or remove content if we reasonably believe these terms have been broken.</p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Our intellectual property",
    body: (
      <>
        <p>
          The website and its content, including text, insights, frameworks, graphics, images, videos, the Arete Partners name and
          logo, and the website design, belong to Arete Partners or our licensors and are protected by intellectual property laws.
        </p>
        <p>
          You may view and print pages, and share links to them, for your own non-commercial or internal business use, as long as
          you keep any copyright notices and credit Arete Partners. Any other use, including copying, modifying, republishing or
          selling our content, or using our name or logo, needs our prior written permission.
        </p>
      </>
    ),
  },
  {
    id: "your-submissions",
    title: "Information you send us",
    body: (
      <>
        <p>
          When you contact us, please do not send confidential or sensitive information until a written agreement covering
          confidentiality is in place. You confirm that the information you send is accurate and that you are entitled to share it.
        </p>
        <p>
          We handle personal data in your submissions as described in our <Link href="/privacy-policy">Privacy Policy</Link>, which forms
          part of these terms.
        </p>
      </>
    ),
  },
  {
    id: "third-party",
    title: "Links to other websites",
    body: (
      <p>
        The website may link to websites, videos or services run by others, such as social-media platforms. We do not control them
        and are not responsible for their content, availability or privacy practices. Using them is at your own risk and subject to
        their terms.
      </p>
    ),
  },
  {
    id: "availability",
    title: "Availability and changes to the website",
    body: (
      <p>
        We aim to keep the website available and accurate, but we may change, suspend or withdraw any part of it at any time without
        notice. We do not guarantee that the website will be uninterrupted, error-free or free from viruses, so please use suitable
        security software.
      </p>
    ),
  },
  {
    id: "disclaimer",
    title: "Disclaimer",
    body: (
      <p>
        The website and its content are provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. To the extent the law allows, we make no promises or
        warranties, express or implied, about the website&rsquo;s accuracy, completeness, reliability or fitness for a particular purpose.
        Figures, outcomes and examples on the website illustrate past or typical results and do not guarantee future results.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: (
      <>
        <p>
          To the extent the law allows, Arete Partners is not liable for any indirect, incidental, special or consequential loss, or
          for loss of profit, revenue, data or goodwill, arising from your use of, or inability to use, the website or its content.
        </p>
        <p>
          Nothing in these terms limits liability that cannot be limited by law, or your rights as a consumer or Data Principal under
          applicable law, including India&rsquo;s Digital Personal Data Protection Act, 2023.
        </p>
      </>
    ),
  },
  {
    id: "indemnity",
    title: "Your responsibility",
    body: (
      <p>
        You agree to compensate Arete Partners for reasonable losses, claims and costs that arise because you broke these terms or
        misused the website, to the extent the law allows.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: (
      <p>
        We may update these terms from time to time. The effective date at the top shows when they were last changed. If you keep
        using the website after a change, the updated terms apply to you.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law and disputes",
    body: (
      <p>
        These terms are governed by the laws that apply to Arete Partners, and disputes about them will be heard by the competent
        courts with jurisdiction over Arete Partners. This does not take away any protection you have under the mandatory laws of the
        country where you live. Before going to court, please contact us so we can try to resolve the issue informally.
      </p>
    ),
  },
  {
    id: "general",
    title: "General",
    body: (
      <ul>
        <li>If any part of these terms is found to be unenforceable, the rest stays in effect.</li>
        <li>If we do not enforce a right straight away, we have not given it up.</li>
        <li>These terms and our Privacy Policy are the whole agreement between you and us about using the website.</li>
      </ul>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <div className={styles.contactCard}>
        <p>
          <strong>Arete Partners</strong>
        </p>
        <p>463 7th Ave, New York, NY 10018, USA</p>
        <p>
          Email: <a href={`mailto:${EMAIL}?subject=${encodeURIComponent("Terms of Use")}`}>{EMAIL}</a>
        </p>
        <p>Phone: +1 (212) 695-1962</p>
      </div>
    ),
  },
];

export default function TermsOfUsePage() {
  return (
    <LegalDocument
      kicker="Legal"
      title="Terms of Use"
      effective={EFFECTIVE}
      intro={
        <p>
          Please read these terms before using our website. They explain what you can expect from us and what we expect from you. How
          we handle personal data is explained in our <Link href="/privacy-policy">Privacy Policy</Link>.
        </p>
      }
      sections={sections}
    />
  );
}
