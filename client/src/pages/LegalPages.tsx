import React from "react";
import { Link } from "wouter";
import { PageLayout } from "@/components/PageLayout";
import { Breadcrumb } from "@/components/ClassUpUI";
import { SEO } from "@/components/SEO";

// Interim legal documents (8 December 2026). Not lawyer-reviewed: do not describe them as reviewed.
// Source: claude/ClassUp_Interim_Legal_Documents_v2.md, sections A and C. Wording used as written.
export const LEGAL_PUBLISHED = "8 December 2026";

const h2: React.CSSProperties = { fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 20, fontWeight: 800, color: "#1A1A1A", margin: "36px 0 12px" };
const h3: React.CSSProperties = { fontSize: 16, fontWeight: 800, color: "#1A1A1A", margin: "18px 0 8px" };
const p: React.CSSProperties = { fontSize: 15, color: "#444", lineHeight: 1.75, margin: "0 0 12px" };
const ul: React.CSSProperties = { listStyleType: "disc", fontSize: 15, color: "#444", lineHeight: 1.75, paddingLeft: 22, margin: "0 0 12px" };
const th: React.CSSProperties = { textAlign: "left", padding: "10px 12px", background: "#F5F2EC", fontWeight: 700, color: "#1A1A1A", borderBottom: "1px solid #E5E0D5", verticalAlign: "top" };
const td: React.CSSProperties = { padding: "10px 12px", borderBottom: "1px solid #EEE9DF", color: "#444", verticalAlign: "top", lineHeight: 1.6 };
const linkStyle: React.CSSProperties = { color: "#534AB7", textDecoration: "underline" };

function Table({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div style={{ overflowX: "auto", margin: "8px 0 16px" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14, minWidth: 560 }}>
        <thead>
          <tr>{head.map((h) => <th key={h} style={th}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => <td key={j} style={td}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function LegalShell({ title, crumb, path, description, children }: { title: string; crumb: string; path: string; description: string; children: React.ReactNode }) {
  return (
    <PageLayout>
      <SEO title={`${title} | ClassUp`} description={description} canonicalPath={path} />
      <section className="cu-section" style={{ paddingTop: 32 }}>
        <div className="container" style={{ maxWidth: 820 }}>
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: crumb }]} />
          <div className="cu-eyebrow mb-4">LEGAL</div>
          <h1 className="cu-h1 mb-4">{title}</h1>
          <p style={{ fontSize: 14, color: "#888", marginBottom: 24 }}>Last updated: {LEGAL_PUBLISHED}</p>
          {children}
        </div>
      </section>
    </PageLayout>
  );
}

export function Privacy() {
  return (
    <LegalShell
      title="Privacy Policy"
      crumb="Privacy Policy"
      path="/privacy"
      description="How ClassUp collects, uses, stores and shares information about parents and children, including every overseas service we use."
    >
      <p style={p}>
        ClassUp is run by DIVTAB Holdings Pty Ltd (ABN 12 695 810 934), 12 Miriam Close, Wheelers Hill VIC 3150 ("we", "us"). This policy explains what personal information we collect about parents and children, why, where it goes, how long we keep it, and what you can ask us to do with it. We follow the Australian Privacy Principles in the Privacy Act 1988 (Cth).
      </p>
      <p style={p}>This is an interim policy, published while our full policy is being prepared with our lawyers. They have not reviewed this interim version. We will email you before the full policy replaces it.</p>
      <p style={p}>ClassUp is for children preparing for Year 5 or Year 7 NAPLAN. A parent or carer creates the account and adds each child. Children do not sign up themselves.</p>

      <h2 style={h2}>1. What we collect</h2>
      <h3 style={h3}>About you (the parent or carer)</h3>
      <ul style={ul}>
        <li>Your name and email address.</li>
        <li>Your Google profile name and email, if you sign in with Google.</li>
        <li>What you type or say to the parent coach. If you talk to the parent coach by voice, your live voice is processed by Microsoft in the United States. ClassUp does not store the audio or a transcript, but if Microsoft's safety systems flag content, Microsoft may keep it for a limited period and its staff may listen to or review it (see section 3).</li>
        <li>Any feedback or questions you send our team, as text or as a voice note. A voice note is turned into text by Microsoft in Australia, and we keep the text, not the audio.</li>
        <li>Your choices in the app, such as email preferences and whether you have given consent for the child voice coach.</li>
        <li>Technical information when you use the site, such as the browser you use and your IP address. We do not use advertising cookies.</li>
      </ul>
      <h3 style={h3}>About your child</h3>
      <ul style={ul}>
        <li>First name or a nickname. We never ask for your child's surname, date of birth, school or photo.</li>
        <li>The year they are preparing for (Year 5 or Year 7).</li>
        <li>Gender, only if you choose to give it. It is used only to choose "he" or "she" in reports; if you leave it blank, we use "they".</li>
        <li>Their answers, scores and time taken in the diagnostic and practice sessions, and the skills these show.</li>
        <li>What they type to their AI coach (Luna or Leo are AI characters, not people), and their coach choice.</li>
        <li>If you turn on the voice coach for your child: their voice, live, while they talk to the coach. ClassUp does not record or store the audio or a transcript. The live audio is processed by Microsoft in the United States. If Microsoft's safety systems flag content, Microsoft may keep it for a limited period (Microsoft has not confirmed the exact length for our deployment) and authorised Microsoft staff, who may be outside the United States, may listen to or review it (see section 3).</li>
      </ul>
      <p style={p}>We aim to collect only what we need to run the lessons and tell you how your child is going.</p>

      <h2 style={h2}>2. How we use it</h2>
      <ul style={ul}>
        <li>To run the diagnostic, choose practice questions and coach your child.</li>
        <li>To write your child's report and your weekly emails about their progress.</li>
        <li>To answer your questions through the parent coach and our team.</li>
        <li>To keep the service safe, fix faults and stop misuse.</li>
        <li>To improve our questions and explanations, using results grouped across many children.</li>
      </ul>
      <p style={p}>We do not sell personal information, use it for advertising, or use your or your child's information to train AI models.</p>
      <p style={p}>
        <strong>Automated decisions.</strong> ClassUp's software uses your child's year level, answers, scores, time taken and skill results to choose practice questions, and uses AI to write parts of the report and weekly emails. These are suggestions about learning, not decisions about your child's rights or schooling. AI-written parts are labelled. You can ask us how a recommendation was made.
      </p>

      <h2 style={h2}>3. Where your information goes</h2>
      <p style={p}>
        We store your account and your child's records in Australia (Sydney). Some services we use process information overseas, in the United States and Japan. Before we send personal information to an overseas service, we take reasonable steps to ensure it does not breach the Australian Privacy Principles, including by using its business terms and data processing agreement and by limiting what we send (for example, replacing exact matches of the first names you gave us for your children before text AI calls, not sending names to the voice coach, and removing names, emails, chat text and answers from error reports). We remain accountable under the Privacy Act for how these services handle it on our behalf. If you choose to sign in with Google, your browser connects to Google in the United States (sending your sign-in request, IP address and device details) and Google shares your name and email with us under its own terms; we do not send your child's ClassUp records to Google.
      </p>
      <Table
        head={["Service", "What it receives", "Where", "How long they keep it"]}
        rows={[
          ["Supabase (database and sign-in)", "Your account details, your children's profiles, answers, results, coach messages, choices and consent records. No voice audio is stored here and no transcript is made (see the Microsoft Azure OpenAI row for flagged audio).", "Australia (Sydney)", "Until we delete it (section 4). Backups about 7 days."],
          ["Vercel (web hosting)", "Page requests and technical logs holding ID numbers but no names", "Australia (Sydney); requests may pass through Vercel's global network on the way", "Short-term logs under Vercel's hosting terms"],
          [
            "Anthropic (AI for the text coach, parent coach, reports and weekly emails)",
            "Your child's year level, answers, results and what they type to the coach; what you type to the parent coach. Before anything is sent, our servers replace the first names you gave us for your children with a placeholder and put them back when the answer returns. If your child types their own name in lower case, a nickname, or other details such as a friend's or school's name, that text is sent as typed.",
            "United States",
            "Up to 30 days, or up to 2 years if their safety systems flag content",
          ],
          [
            "Microsoft Azure OpenAI (voice coach)",
            "Your child's live voice, their year level and the question on screen (child voice coach, only if you turn it on); your voice if you use the parent voice coach. We do not send your child's name to the voice coach, but anything said aloud, including names, is sent in the audio.",
            "United States",
            "ClassUp does not store the audio, and no transcript is made. We do not have Microsoft's approval to switch off its safety monitoring, so if Microsoft's safety (abuse monitoring) systems flag content, Microsoft may keep it for a limited period and authorised Microsoft staff, who may be outside the United States, may listen to or review it. Microsoft has not confirmed the exact length of that period for our deployment, and does not publish where these staff are, so we cannot name those countries.",
          ],
          ["Microsoft Azure Speech (read-aloud explanations and voice notes)", "The text of explanations read aloud, with no information about your child. If you send our team a voice note, your recorded voice, to turn it into text.", "Australia (Australia East)", "Not stored by ClassUp; processed under Microsoft's Azure terms"],
          ["Resend (email delivery)", "Your email address, and your child's first name and progress in the emails we send you", "Japan", "For a short period under Resend's service. We do not track opens or clicks."],
          ["Sentry (error reports)", "Technical details of errors, with names, emails, chat text and answers removed before sending. Sentry uses your connection's IP address to work out an approximate city and country, and records browser and device details.", "United States", "Under Sentry's terms"],
          ["Google (only if you sign in with Google)", "Your sign-in request (such as your IP address and browser details) and the fact that you are signing in to ClassUp. Google then shares your name and email with us.", "United States", "Under Google's terms"],
          ["Stripe (payments, from late January 2027)", "Nothing is sent to Stripe during the free holiday program. If you later choose a paid plan, Stripe receives your payment details. We never see your full card number.", "United States", "Under Stripe's terms"],
        ]}
      />
      <p style={p}>
        <strong>Past analytics.</strong> Until 2 December 2026 the app included code for PostHog (United States), an analytics service. We removed it on 2 December 2026, and we hold no data with PostHog.
      </p>

      <h2 style={h2}>4. How long we keep it</h2>
      <Table
        head={["Information", "How long"]}
        rows={[
          ["Your account, your children's profiles, answers, reports and practice history", "While your account is open. Deleted when you delete your account or remove a child."],
          ["What your child types to their coach", "12 months, then deleted (or earlier, when you delete your account or remove the child)"],
          ["What you type to the parent coach", "12 months, then deleted (or earlier, when you delete your account)"],
          ["Feedback and questions you send our team (as text)", "12 months, then deleted (or earlier, when you delete your account or remove the child)"],
          ["Records of emails we sent you", "12 months"],
          ["Usage records we keep to prevent misuse", "30 days"],
          ["Usage statistics and learning alerts", "12 months"],
          ["Report links you share", "Deleted 30 days after the link expires or you turn it off"],
          ["Voice coach consent records", "Deleted with the account"],
          ["Records of our own staff actions", "7 years"],
        ]}
      />
      <p style={p}>When we delete something, copies in our backups are gone within about 7 days.</p>

      <h2 style={h2}>5. Your child's privacy</h2>
      <ul style={ul}>
        <li>Only a parent or carer can create the account, add a child or turn on the child voice coach. The child voice coach needs your express consent, a code emailed to you to confirm it is you, and your child's own in-app agreement before they first use it.</li>
        <li>We ask for the least information we can: a first name or nickname and a year level.</li>
        <li>Exact matches of the first names you gave us for your children are replaced before text is sent to our AI provider, Anthropic. Names typed in lower case, nicknames, other details your child types, and anything said aloud to the voice coach are sent as typed or spoken (see section 3).</li>
        <li>Children see no advertising and cannot be contacted by other users.</li>
        <li>We give the AI coach safety instructions: to stop when a child asks to stop, to stay on schoolwork, not to act as a friend or counsellor, and to point a child to a trusted adult or Kids Helpline (1800 55 1800) if they say they are unsafe. AI can make mistakes or fail to follow its instructions, so these are not a guarantee and not a substitute for an adult. Please supervise your child's use, as our Free Holiday Program Terms ask.</li>
      </ul>

      <h2 style={h2}>6. Your rights</h2>
      <p style={p}>You can, at any time:</p>
      <ul style={ul}>
        <li><strong>See your information:</strong> email <a href="mailto:rahul@classup.com.au" style={linkStyle}>rahul@classup.com.au</a> and we will send you a copy of what we hold about you and your children within 30 days.</li>
        <li><strong>Correct it:</strong> edit names and year levels in the app, or email us.</li>
        <li><strong>Delete a child:</strong> Settings on your child's card, "Remove [name]". We email you a code to confirm.</li>
        <li><strong>Delete your account:</strong> Settings, "Delete account". We email you a code to confirm. Your account, your children's profiles, answers, reports and chats are deleted (and gone from backups within about 7 days). A few records are kept for the periods in section 4, such as records of emails we sent and of our own staff actions, and overseas providers may keep data for the periods in section 3.</li>
        <li><strong>Withdraw voice consent:</strong> turn off the voice coach in your child's settings.</li>
        <li><strong>Stop emails:</strong> use the unsubscribe link in any email.</li>
      </ul>

      <h2 style={h2}>7. Security</h2>
      <p style={p}>
        Information is encrypted in transit and at rest. Access inside ClassUp is limited to the people who run it, and actions in our admin tools are logged. We collect no payment details during the free holiday program; if you choose a paid plan from late January 2027, Stripe will handle your payment details. If a data breach is likely to cause serious harm, we will tell you and the Office of the Australian Information Commissioner, as the law requires.
      </p>

      <h2 style={h2}>8. Cookies and analytics</h2>
      <p style={p}>We use cookies needed to keep you signed in. We do not use analytics or advertising cookies.</p>

      <h2 style={h2}>9. Questions and complaints</h2>
      <p style={p}>
        Email <a href="mailto:rahul@classup.com.au" style={linkStyle}>rahul@classup.com.au</a> or write to us at the address above. We will reply within 30 days. If you are not happy with our answer, you can complain to the Office of the Australian Information Commissioner at{" "}
        <a href="https://www.oaic.gov.au" target="_blank" rel="noopener noreferrer" style={linkStyle}>www.oaic.gov.au</a> or on 1300 363 992.
      </p>

      <h2 style={h2}>10. Changes</h2>
      <p style={p}>If we change this policy in a way that matters, we will email you before the change takes effect.</p>
    </LegalShell>
  );
}

export function HolidayTerms() {
  const terms: Array<[string, React.ReactNode]> = [
    ["Who can use it.", "You must be 18 or over and the parent or carer of each child you add. You are responsible for keeping your login details secure and for taking reasonable steps to supervise your child's use of ClassUp."],
    [
      "What's free, and for how long.",
      <>The program is free until <strong>28 January 2027</strong>. We do not collect a card during the program and will never charge you without your agreement. Before the program ends we will email you about paid plans. If you choose to subscribe, separate subscription terms will apply and you will see them before you enter any payment details. If you don't subscribe, your free access ends on 28 January 2027.</>,
    ],
    ["Places.", "Places are limited. The first 100 families get a place automatically. After that, new sign-ups join a waitlist, and each place is approved by our founder, Rahul Tabeck, as capacity allows."],
    ["What ClassUp is, and isn't.", "ClassUp is an educational practice and coaching tool. It is not affiliated with or endorsed by ACARA or NAPLAN. We do not promise any particular NAPLAN result. Coach notes, explanations and parts of reports are written with AI help. AI can make mistakes, including in maths; we work to keep them accurate, but they are a guide, not a formal assessment."],
    ["The voice coach.", "The child voice coach is optional and off until you turn it on for each child. Turning it on requires your consent, a code emailed to you, and your child's agreement. You can turn it off at any time."],
    ["Fair use.", "You and your child must not misuse ClassUp, try to break or overload it, copy our questions or content, or use it to harm others. To keep ClassUp fair and running for every family, we may set reasonable limits on use (for example, voice minutes). We may suspend or close an account if these terms are seriously or repeatedly broken. Unless urgent action is needed to protect safety, security or other users, we will email you first and give you a reasonable chance to fix the problem."],
    ["Changes and ending the program.", "The program is new and we are improving it as we go. We may make minor updates to features at any time. We may make a material change to features, or end the program before 28 January 2027, only if this is reasonably necessary for security, safety or legal reasons, or because a service we rely on fails or becomes unavailable. Unless urgent action is needed for security, safety, legal compliance or an unexpected outage of a service we rely on, we will give you at least 7 days' notice by email before the change or closure takes effect. If we end the program early or you don't accept a change, you can ask us for a copy of your child's reports and delete your account at any time."],
    ["Your consumer rights.", "Nothing in these terms excludes, restricts or changes any guarantee, right or remedy you have under the Australian Consumer Law, including your right to recover reasonably foreseeable loss if we fail to meet a consumer guarantee. To the extent the law allows, and without limiting those guarantees, we are not liable for loss that was not reasonably foreseeable when you created your account. You are not liable to us for any loss arising from your or your child's use of the program, except loss caused by your own fraud or unlawful conduct; if the program is misused, we may suspend the account instead."],
    ["Privacy.", <>Our <Link href="/privacy" style={linkStyle}>Privacy Policy</Link> explains how we handle your and your child's information.</>],
    ["Law.", "These terms are governed by the laws of Victoria, Australia."],
    ["Contact.", <a href="mailto:rahul@classup.com.au" style={linkStyle}>rahul@classup.com.au</a>],
  ];
  return (
    <LegalShell
      title="Free Holiday Program Terms of Use"
      crumb="Holiday Program Terms"
      path="/holiday-terms"
      description="Terms of use for the ClassUp free holiday program, free until 28 January 2027 with no card."
    >
      <p style={p}>
        These terms apply to the ClassUp free holiday program. ClassUp is run by DIVTAB Holdings Pty Ltd (ABN 12 695 810 934), 12 Miriam Close, Wheelers Hill VIC 3150 ("we", "us"). By creating an account, you agree to these terms.
      </p>
      <ol style={{ ...ul, listStyleType: "decimal", paddingLeft: 24 }}>
        {terms.map(([title, body]) => (
          <li key={title} style={{ marginBottom: 12 }}>
            <strong>{title}</strong> {body}
          </li>
        ))}
      </ol>
    </LegalShell>
  );
}
