import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { PageIntro, SiteShell } from "@/components/site-shell";
import { company, email, lines } from "@/lib/content";
import { localizedSeo } from "@/lib/messages";

export const Route = createFileRoute("/privacy")({
  head: localizedSeo("meta.privacy.title", "meta.privacy.description", "/privacy"),
  component: Privacy,
});

// shortcut: legal text is English only; translate per locale if a market requires it.
function Privacy() {
  return (
    <SiteShell>
      <PageIntro
        title="Privacy policy"
        lede="What this website does with your data, under the EU General Data Protection Regulation (GDPR). Short version: no tracking, no analytics, no advertising cookies."
      />
      <article className="mx-auto max-w-3xl space-y-10 [&_p]:max-w-[34rem] [&_ul]:max-w-[34rem] px-5 pb-24 text-sm leading-relaxed text-muted md:px-8 md:text-base [&_a]:text-fg [&_a]:underline [&_a]:underline-offset-4 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:text-fg [&_li]:mt-2 [&_ul]:list-disc [&_ul]:pl-5">
        <Section title="1. Who is responsible">
          <p>
            {company.name} is the controller of the personal data processed on this website.
            Contact: <a href={`mailto:${email}`}>{email}</a>
            {lines.map((l) => (
              <span key={l.id}>
                {" · "}
                <a href={l.href} target="_blank" rel="noopener noreferrer">WhatsApp ({l.id === "sales" ? "Commercial" : "Technical"})</a>
              </span>
            ))}
          </p>
        </Section>

        <Section title="2. Visiting the website (hosting)">
          <p>
            The site is hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA.
            Each request sends technical data to the server: your IP address, the date and
            time, the page requested, the referrer and your browser's user agent. This is
            needed to deliver the page and keep it secure (Art. 6(1)(f) GDPR, legitimate
            interest). Vercel keeps these logs for a short period only. Transfers to the USA are
            covered by the EU-US Data Privacy Framework and Standard Contractual Clauses.
          </p>
        </Section>

        <Section title="3. Fonts">
          <p>
            All fonts are served from this website's own server. Your browser does not contact
            Google Fonts or any other font service.
          </p>
        </Section>

        <Section title="4. Storage on your device">
          <p>Only these items are stored, and none of them track you:</p>
          <ul>
            <li>
              <strong className="text-fg">caboguest-locale</strong> (cookie, 1 year): the
              language you picked. Set only when you choose a language.
            </li>
            <li>
              <strong className="text-fg">Theme</strong> (local storage): your light or dark
              mode choice. Set only when you switch it.
            </li>
            <li>
              <strong className="text-fg">cgs-seen</strong> (session storage): remembers the
              intro animation already played. It is deleted when you close the tab.
            </li>
          </ul>
          <p>
            These are strictly necessary for features you request, so no consent is needed
            (Art. 5(3) ePrivacy Directive, § 25(2) TDDDG). No analytics, advertising or
            social-media trackers are used.
          </p>
        </Section>

        <Section title="5. YouTube video">
          <p>
            The demo video on the RackFolio page is a YouTube video by Google Ireland Limited,
            Gordon House, Barrow Street, Dublin 4, Ireland. It loads only after you click play.
            Until then, no connection is made to YouTube. Once you click, the video loads from
            youtube-nocookie.com, and Google receives your IP address and can set cookies. Google
            may transfer data to the USA. The legal basis is your consent (Art. 6(1)(a) GDPR).
            Reload the page to stop the connection. See{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
              Google's privacy policy
            </a>
            .
          </p>
        </Section>

        <Section title="6. Contacting us">
          <p>
            The inquiry form does not send anything to our server. It opens your own email
            program with a pre-filled message, and nothing is transmitted until you send it.
            If you write by email, or by WhatsApp (operated by WhatsApp Ireland Limited / Meta),
            we use your details only to answer and, where relevant, to prepare an offer
            (Art. 6(1)(b) and (f) GDPR). We delete them once the conversation is finished, unless
            the law requires us to keep them (for example, tax rules for contracts).
          </p>
        </Section>

        <Section title="7. Platform script">
          <p>
            Each page loads a small script from grok.com (xAI) that shows the "Created with
            Grok" badge of the site builder. Your browser therefore sends its IP address and
            user agent to X.AI LLC, USA. The legal basis is our legitimate interest in running
            the site on this platform (Art. 6(1)(f) GDPR). Data may be processed in the USA.
          </p>
        </Section>

        <Section title="8. No obligation, no profiling">
          <p>
            You are not required to give us any personal data. Without contact details we simply
            cannot reply to you. We do not use automated decision-making or profiling (Art. 22
            GDPR).
          </p>
        </Section>

        <Section title="9. Your rights">
          <p>Under the GDPR you have the right to:</p>
          <ul>
            <li>access your data (Art. 15)</li>
            <li>correct it (Art. 16)</li>
            <li>have it deleted (Art. 17)</li>
            <li>restrict its processing (Art. 18)</li>
            <li>receive it in a portable format (Art. 20)</li>
            <li>object to processing based on legitimate interest (Art. 21)</li>
            <li>withdraw a consent at any time, effective for the future (Art. 7(3))</li>
          </ul>
          <p>
            Email <a href={`mailto:${email}`}>{email}</a> to use any of them. You can also
            complain to a data protection supervisory authority, for example the one in your
            EU country of residence.
          </p>
        </Section>

        <p className="text-xs text-subtle">Last updated: 2 December 2026</p>
      </article>
    </SiteShell>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2>{title}</h2>
      {children}
    </section>
  );
}
