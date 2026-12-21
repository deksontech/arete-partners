import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument, type LegalSection } from "@/components/legal/LegalDocument";
import styles from "@/components/legal/legal.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Arete Partners collects, uses, protects and erases personal data, and how you can exercise your rights under India's Digital Personal Data Protection Act, 2023.",
  alternates: { canonical: "/privacy-policy" },
};

const EFFECTIVE = "19 December 2026";
const EMAIL = "info@aretepartners.com";

const Mail = ({ subject }: { subject: string }) => (
  <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`}>{EMAIL}</a>
);

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <>
        <p>
          Arete Partners (&ldquo;Arete Partners&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) is a technology-enabled consulting firm. For the
          personal data described in this policy, we are the <strong>Data Fiduciary</strong>: we decide why and how your personal
          data is processed.
        </p>
        <div className={styles.contactCard}>
          <p>
            <strong>Arete Partners</strong>
          </p>
          <p>463 7th Ave, New York, NY 10018, USA</p>
          <p>
            Email: <Mail subject="Privacy question" />
          </p>
          <p>Phone: +1 (212) 695-1962</p>
        </div>
        <p>
          This policy explains how we handle personal data collected through this website and through enquiries you send us. It is
          written to meet the Digital Personal Data Protection Act, 2023 (&ldquo;DPDP Act&rdquo;) and the Digital Personal Data Protection
          Rules, 2025 (&ldquo;DPDP Rules&rdquo;) of India, and it applies to everyone whose data we process, wherever they are.
        </p>
      </>
    ),
  },
  {
    id: "data-we-collect",
    title: "Personal data we collect",
    body: (
      <>
        <p>We collect only the personal data listed below. We do not collect sensitive information such as financial details, health information or government ID numbers through this website.</p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">When</th>
                <th scope="col">Personal data</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>You submit the contact form</td>
                <td>Name, email address, phone number, location (city or country), type of request, and the message you write.</td>
              </tr>
              <tr>
                <td>You email or call us</td>
                <td>Your name, email address or phone number, and whatever you choose to tell us in the email or call.</td>
              </tr>
              <tr>
                <td>You send us a CV or job enquiry</td>
                <td>The details in your CV and covering message, such as education, work history and contact details.</td>
              </tr>
              <tr>
                <td>You visit the website</td>
                <td>
                  Technical records kept by our hosting provider: IP address, browser and device type, pages requested, and the date
                  and time of each request (server logs).
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          <strong>Cookies and tracking:</strong> this website does not use advertising cookies, analytics trackers or social-media
          pixels. If we add any non-essential cookies in future, we will update this policy and ask for your consent first.
        </p>
      </>
    ),
  },
  {
    id: "purposes",
    title: "Why we use it",
    body: (
      <>
        <p>Each item of personal data is used only for the purpose it was collected for:</p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Purpose</th>
                <th scope="col">What it lets us do for you</th>
                <th scope="col">Basis</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Responding to your enquiry</td>
                <td>Reply to your message, schedule a meeting, or arrange the consultation or training discussion you asked for.</td>
                <td>Your consent (DPDP Act, s. 6)</td>
              </tr>
              <tr>
                <td>Following up on your request</td>
                <td>Send information you asked for about our services, trainings or insights related to your enquiry.</td>
                <td>Your consent (s. 6)</td>
              </tr>
              <tr>
                <td>Recruitment</td>
                <td>Consider your application for a role and contact you about it.</td>
                <td>Your consent (s. 6), or data you voluntarily provided for that purpose (s. 7(a))</td>
              </tr>
              <tr>
                <td>Security and reliability</td>
                <td>Keep the website secure, detect misuse and fix technical problems, using server logs.</td>
                <td>Legitimate use and legal obligations (s. 7 and DPDP Rules, r. 6 and r. 8(3))</td>
              </tr>
              <tr>
                <td>Meeting legal obligations</td>
                <td>Comply with laws, court orders or requests from authorities that legally bind us.</td>
                <td>Legitimate use (s. 7)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>We do not sell your personal data, use it for automated decision-making about you, or use it for advertising.</p>
      </>
    ),
  },
  {
    id: "consent",
    title: "Consent and how to withdraw it",
    body: (
      <>
        <p>
          When you use the contact form, we show you a short notice and ask you to tick a box to give consent before anything is
          sent. Your consent is free, specific and limited to the purposes above, and you can withdraw it at any time.
        </p>
        <p>
          <strong>Withdrawing consent is as easy as giving it.</strong> Email <Mail subject="Withdraw consent" /> with the subject
          &ldquo;Withdraw consent&rdquo; from the email address you used, or tell us on any call. We will stop processing your data for
          those purposes and erase it unless the law requires us to keep it. Withdrawing consent does not affect processing that
          happened before you withdrew it.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>Under the DPDP Act you have the right to:</p>
        <ul>
          <li>
            <strong>Access information</strong> (s. 11): a summary of the personal data we hold about you, how we process it, and who
            we have shared it with.
          </li>
          <li>
            <strong>Correction, completion, updating and erasure</strong> (s. 12): fix inaccurate or incomplete data, or have data
            erased when it is no longer needed for the purpose, unless the law requires us to keep it.
          </li>
          <li>
            <strong>Grievance redressal</strong> (s. 13): raise a complaint with us and have it resolved.
          </li>
          <li>
            <strong>Nominate</strong> (s. 14): name another person to exercise your rights if you die or become unable to act.
          </li>
        </ul>
        <h3>How to make a request</h3>
        <ol>
          <li>
            Email <Mail subject="Data protection request" /> with the subject &ldquo;Data protection request&rdquo;.
          </li>
          <li>Say which right you want to exercise and give any details that help us find your data.</li>
          <li>
            Send it from, or tell us, the <strong>email address or phone number you used with us</strong>. That is the identifier we
            use to find your records, and we may ask you to confirm it so we only release data to the right person.
          </li>
        </ol>
        <p>
          We will acknowledge your request and respond within a reasonable time, and in any case <strong>within 90 days</strong>.
          There is no charge.
        </p>
        <p>
          To nominate someone, email us with their name and contact details and how they are related to you. A nominee can then
          exercise your rights in the circumstances described in the DPDP Act.
        </p>
      </>
    ),
  },
  {
    id: "grievances",
    title: "Grievances and complaints",
    body: (
      <>
        <p>
          If you are unhappy with how we have handled your personal data or a request, contact the person responsible for
          answering questions about our data processing:
        </p>
        <div className={styles.contactCard}>
          <p>
            <strong>Grievance Officer, Arete Partners</strong>
          </p>
          <p>
            Email: <Mail subject="Data protection grievance" />
          </p>
          <p>463 7th Ave, New York, NY 10018, USA</p>
        </div>
        <p>
          We will acknowledge your grievance and resolve it within <strong>90 days</strong>. If you are not satisfied with our
          response, you may complain to the <strong>Data Protection Board of India</strong> after first using our grievance process,
          as the DPDP Act requires.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Who we share it with",
    body: (
      <>
        <p>We share personal data only when it is needed for the purposes above:</p>
        <ul>
          <li>
            <strong>Service providers (Data Processors)</strong> who host this website and run our email and business systems. They
            process data only on our instructions, under a written contract that requires them to protect it.
          </li>
          <li>
            <strong>Professional advisers</strong>, such as lawyers and auditors, where needed and under a duty of confidentiality.
          </li>
          <li>
            <strong>Authorities</strong>, when the law, a court or a regulator legally requires us to.
          </li>
        </ul>
        <p>We remain responsible for personal data that our Data Processors handle on our behalf.</p>
      </>
    ),
  },
  {
    id: "transfers",
    title: "Transfers outside India",
    body: (
      <p>
        Arete Partners has an office in the United States and uses service providers that may store data outside India. Your
        personal data may therefore be processed outside India. Section 16 of the DPDP Act permits this, except to countries the
        Government of India restricts. We do not transfer data to any restricted country, and the same protections described in
        this policy apply wherever your data is processed.
      </p>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <>
        <p>
          We keep personal data only as long as it is needed for the purpose you gave it for, or until you withdraw consent,
          whichever is earlier. After that we erase it, and we make sure our Data Processors erase it too, unless the law requires us
          to keep it longer.
        </p>
        <ul>
          <li>
            <strong>Enquiries:</strong> kept while we deal with your request and any engagement that follows, and erased no later
            than 24 months after our last contact with you.
          </li>
          <li>
            <strong>Job applications:</strong> kept for the recruitment process and erased no later than 12 months after it ends,
            unless you join us or ask us to keep your CV on file.
          </li>
          <li>
            <strong>Server logs:</strong> kept for at least one year and then deleted, as the DPDP Rules (r. 8(3)) require for
            security and investigation.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "security",
    title: "How we protect it",
    body: (
      <>
        <p>We take reasonable security safeguards to prevent personal data breaches, including:</p>
        <ul>
          <li>encryption of data in transit (HTTPS) on this website;</li>
          <li>access to personal data limited to people who need it for the purposes above;</li>
          <li>logging and monitoring of access, so misuse can be detected and investigated;</li>
          <li>backups so data can be restored if it is lost; and</li>
          <li>contracts with our Data Processors that require equivalent safeguards.</li>
        </ul>
      </>
    ),
  },
  {
    id: "breaches",
    title: "If a data breach happens",
    body: (
      <p>
        If a personal data breach affects you, we will tell you without delay, using the email address or phone number you gave us.
        We will explain what happened and when, the likely consequences for you, what we are doing about it, steps you can take to
        protect yourself, and who to contact with questions. We will also report the breach to the Data Protection Board of India,
        as the DPDP Rules require.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children and persons with disability",
    body: (
      <>
        <p>
          This website and our services are meant for adults and organisations. We do not knowingly collect personal data from anyone
          under 18. If we need a child&rsquo;s personal data, we will first obtain verifiable consent from their parent or lawful guardian,
          as section 9 of the DPDP Act requires. We never track, monitor the behaviour of, or target advertising at children.
        </p>
        <p>
          If a person with a disability has a lawful guardian, we will seek the guardian&rsquo;s consent where the law requires it. If you
          believe a child has sent us personal data, email <Mail subject="Child personal data" /> and we will erase it.
        </p>
      </>
    ),
  },
  {
    id: "other-sites",
    title: "Links to other websites",
    body: (
      <p>
        This website links to other sites, such as social-media profiles and video platforms. Those sites have their own privacy
        policies, and we are not responsible for how they handle your data.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We may update this policy when our practices or the law change. The effective date at the top shows when it was last updated.
        If a change affects how we use personal data you have already given us, we will tell you and, where needed, ask for your
        consent again.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDocument
      kicker="Legal"
      title="Privacy Policy"
      effective={EFFECTIVE}
      intro={
        <p>
          We respect your privacy. This policy tells you what personal data we collect, why, how long we keep it, and how you can
          access, correct or erase it, withdraw consent, or complain. Please also read our <Link href="/terms-of-use">Terms of Use</Link>.
        </p>
      }
      summary={{
        title: "At a glance",
        items: [
          <>We collect only what you give us (mainly your contact details and message) plus basic server logs.</>,
          <>We use it to respond to you and keep the site secure. No advertising, no tracking cookies, no selling of data.</>,
          <>You can withdraw consent, or ask to access, correct or erase your data, at any time.</>,
          <>
            Email <Mail subject="Data protection request" /> and we will respond within 90 days.
          </>,
          <>If you are not satisfied, you can complain to the Data Protection Board of India.</>,
        ],
      }}
      sections={sections}
    />
  );
}
