<script setup lang="ts">
import { useCookieConsentStore } from '@/stores/cookieConsentStore'

const cookieConsent = useCookieConsentStore()
</script>

<template>
  <main class="privacy-page">
    <header class="page-heading">
      <span class="eyebrow">PRIVACY</span>
      <h1>Privacy Policy</h1>
      <p>
        This privacy policy explains how Project WorldGen handles personal data when you visit this
        website and use its features.
      </p>
      <p class="last-updated">Last updated: <time datetime="2026-12-06">6 December 2026</time></p>
    </header>

    <div class="statement-content">
      <section class="statement-card">
        <h2>1. Scope and Purpose</h2>
        <p>
          Project WorldGen is an academic project at TU Wien that demonstrates a fictional online
          shop for procedural world generation software. No actual purchases, payments or commercial
          contracts are concluded through this website.
        </p>
        <p>
          Although the shop is a demonstration, some technical data is processed when the website is
          accessed or optional web analytics are enabled. This policy describes both actual
          processing and simulated shop features.
        </p>
        <p>
          Where applicable, personal data is processed in accordance with the
          <a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng">
            General Data Protection Regulation (GDPR) </a
          >, the Austrian Data Protection Act (DSG) and Section 165(3) of the Austrian
          Telecommunications Act 2021 (TKG 2021).
        </p>
      </section>

      <section class="statement-card">
        <h2>2. Data Controller and Contact Information</h2>
        <p>The contact responsible for the operation of this academic website is:</p>
        <dl class="information-list">
          <dt>Name</dt>
          <dd>Marvin Kuba</dd>
          <dt>Kuba</dt>
          <dd>Project WorldGen</dd>
          <dt>Contact address</dt>
          <dd>Oberstinkenbrunn, Oberstinkenbrunn 72, 2023 Oberstinkenbrunn</dd>
          <dt>Email</dt>
          <dd>
            <a href="mailto:e52009255@student.tuwien.ac.at">e52009255@student.tuwien.ac.at</a>
          </dd>
        </dl>
        <p>
          Project WorldGen e.U. is a fictional company created for academic purposes. The actual
          data controller is the operator of this website.Please use the actual contact details
          above for privacy-related requests.
        </p>
      </section>

      <section class="statement-card">
        <h2>3. Website Hosting</h2>
        <p>
          This website is hosted on GitHub Pages, a service provided by GitHub. When you access the
          website, your browser communicates with the hosting infrastructure. GitHub records visitor
          IP addresses for security purposes. Other technical request information, such as browser
          headers, may also be processed by the hosting service.
        </p>
        <p>
          The purpose is to deliver the website and protect its availability and security. Where
          personal data is processed for different purposes, our legal basis is our legitimate
          interest in operating a secure and accessible website (Article 6(1)(f) GDPR). Provided
          that the interests or fundamental rights and freedoms of the data subject do not override
          our legitimate interests, particularly where the data subject is a child.
        </p>
        <p>
          Hosting requests occur independently of your optional analytics choice. GitHub applies its
          own retention and security practices; we do not have access to its internal visitor log
          retention periods.
        </p>
        <p>
          Further information:
          <a
            href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages"
          >
            GitHub Pages documentation
          </a>
          and
          <a
            href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
          >
            GitHub Privacy Statement </a
          >.
        </p>
      </section>

      <section class="statement-card">
        <h2>4. Cookies and Local Storage</h2>
        <p>
          The website uses browser local storage to remember settings that wer made by the visitor
          once he visits the website. Local storage is a browser-based storage technology, rather
          than a conventional HTTP cookie. These stored values are managed on your device and are
          not automatically included in HTTP requests.
        </p>

        <h3>Storage used by Project WorldGen</h3>
        <dl class="information-list">
          <dt><code>worldgen-theme</code></dt>
          <dd>Remembers your selected light or dark appearance.</dd>

          <dt><code>worldgen-cart</code></dt>
          <dd>Remembers the selected products and quantities in your shopping cart.</dd>

          <dt><code>worldgen-cookie-consent</code></dt>
          <dd>Remembers your decision to accept or reject optional analytics.</dd>
        </dl>

        <p>
          Storage used to provide a feature you have requested, such as retaining your cart or
          remembering your selected preferences, is limited to that purpose. Necessary storage is
          used within the exception under Section 165(3) TKG 2021; where personal data is involved,
          the relevant GDPR basis is our legitimate interest in providing these functions. Optional
          analytics is subject to your separate consent.
        </p>
        <p>
          These local storage entries have no automatic expiry date in the application. They remain
          until they are replaced, cleared by the application or deleted by you or your browser.
          Clearing website data may reset your cart, appearance and consent preferences.
        </p>
      </section>

      <section class="statement-card">
        <h2>5. Optional Web Analytics (GoatCounter)</h2>
        <p>
          Project WorldGen uses GoatCounter to measure website visits and understand which pages are
          used. Unlike the simulated checkout and contact form, this analytics service involves
          actual network requests.
        </p>
        <h3>Information processed</h3>
        <ul>
          <li>Page paths, visit times and referring pages.</li>
          <li>Browser, operating system, language and screen size information.</li>
          <li>Approximate geographical information derived from the IP address.</li>
          <li>IP address and browser identification data for temporary visit recognition.</li>
        </ul>
        <p>
          The analytics integration sends page paths rather than contact form or checkout form
          contents. It is not used to serve personalised advertising.
        </p>
        <p>
          The collection of individual pageviews is disabled. GoatCounter stores aggregated website
          usage statistics instead of individual pageview records.
        </p>
        <p>
          Our legal basis for optional analytics is your consent under Article 6(1)(a) GDPR. Any
          non-essential device storage or access that requires consent is also subject to Section
          165(3) TKG 2021. You can refuse optional analytics without losing access to the shop
          demonstration.
        </p>
        <p>
          Further information:
          <a href="https://www.goatcounter.com/help/privacy">GoatCounter Privacy Policy</a>.
        </p>
      </section>

      <section class="statement-card">
        <h2>6. Consent and Withdrawal</h2>
        <p>
          Optional analytics is disabled by default. You can accept all optional processing, reject
          it, or save your individual selection in the cookie preferences panel.
        </p>
        <p>
          You can change or withdraw your consent at any time by opening the cookie settings and
          disabling analytics or selecting &quot;Reject optional&quot;. Withdrawal stops future
          analytics pageview reporting by the application and does not affect processing that was
          lawful before withdrawal.
        </p>
        <p>
          Your choice is stored locally in your browser. If the browser prevents the preference from
          being saved, the application displays a warning; an earlier stored preference may be
          restored on reload.
        </p>
        <button type="button" class="preferences-button" @click="cookieConsent.openSettings()">
          Manage cookie preferences
        </button>
      </section>

      <section class="statement-card">
        <h2>7. Contact Form (Simulated)</h2>
        <p>
          The contact form demonstrates a typical customer enquiry process. It allows you to enter
          your name, email address, subject and message. Form input is validated and processed
          locally in the browser.
        </p>
        <p>
          Submitting this demonstration form does not send a message to a server or deliver an
          email. The data is not saved to a customer database. Form input is cleared after
          submission or when the page is reloaded.
        </p>
        <p>
          You do not need to enter real personal information to try the form. Please use fictional
          test information and do not enter sensitive data. For genuine privacy enquiries, use the
          actual email address stated in Section 2, not the demonstration contact form.
        </p>
      </section>

      <section class="statement-card">
        <h2>8. Shopping Cart, Checkout and Orders (Simulated)</h2>
        <p>
          The checkout demonstrates an online purchasing process and may ask for your name, email
          address, postal address, customer type and, for business customers, company details and a
          VAT identification number.
        </p>
        <p>
          These details are processed in the browser's application state to validate and display a
          simulated order. The product selection is stored separately in local storage. Order
          details generated for the confirmation page are held in application memory. Customer
          details are not transmitted to an order-processing backend or saved as a permanent
          customer record.
        </p>
        <p>
          There are no actual orders, invoices, payments or payment providers in this demonstration.
          You are not entering into a purchase contract by submitting the checkout. No payment
          method can be selected.
        </p>
        <p>
          Required fields are required only for demonstrating the form workflow. If you leave them
          incomplete, the simulated checkout cannot be completed, but the rest of the website
          remains available.
        </p>
      </section>

      <section class="statement-card">
        <h2>9. External Country Information Service</h2>
        <p>
          The checkout retrieves a list of countries from the external CountriesNow API
          (<code>countriesnow.space</code>) to populate the country selection. The request does not
          include your name, email, postal address or other checkout form values.
        </p>
        <p>
          As with any direct browser request, the service can receive your IP address and technical
          request information. The purpose is to provide the country selection for the requested
          checkout feature. The request is independent of optional analytics consent.
        </p>
        <p>
          Where personal data is processed for this purpose, the intended legal basis is the
          legitimate interest in providing a functioning country selection (Article 6(1)(f) GDPR).
          The provider's data retention, processing locations and transfer safeguards have not been
          verified for this academic project.
        </p>
        <p>
          Further information:
          <a href="https://countriesnow.space/swagger-docs/">CountriesNow API documentation</a>.
        </p>
      </section>

      <section class="statement-card">
        <h2>10. Legal Bases and Retention</h2>
        <ul>
          <li>
            <strong>Consent — Article 6(1)(a) GDPR:</strong>
            optional analytics.
          </li>
          <li>
            <strong>Legitimate interests — Article 6(1)(f) GDPR:</strong>
            secure website operation, requested website features, demonstration of the shop and
            responses to general enquiries, where personal data is involved.
          </li>
          <li>
            <strong>Legal obligations — Article 6(1)(c) GDPR:</strong>
            processing needed to comply with applicable legal duties, including responding to
            statutory data protection requests.
          </li>
        </ul>
        <p>
          Demonstration form data is held temporarily in the browser and is discarded when the
          relevant form state is reset or the website is reloaded. Local storage and analytics
          retention are described in Sections 4 and 5.
        </p>
        <p>
          If you contact the actual project operator by email, the information you provide is used
          to respond to and handle your request. Such correspondence is retained for as long as
          necessary to resolve the matter and meet any applicable legal retention requirements.
        </p>
      </section>

      <section class="statement-card">
        <h2>11. Recipients and International Data Transfers</h2>
        <p>
          The external service recipients relevant to this website are GitHub for hosting,
          GoatCounter when optional analytics is enabled, and CountriesNow when its country list is
          requested. An email service may also process messages if you contact the operator by
          email.
        </p>
        <p>
          GitHub operates internationally, and personal data may be processed outside the European
          Economic Area (EEA), including in the United States. GitHub describes the applicable EU-US
          Data Privacy Framework and standard contractual clauses in its privacy statement.
          GoatCounter's published information identifies hosting locations in Finland and Germany.
        </p>
        <!-- TODO: Verify provider roles, data processing agreements where required,
             the actual transfer mechanism and how to obtain a copy of safeguards
             before relying on this paragraph in a published notice.
             Confirm the real email provider and CountriesNow arrangements. -->
        <p>
          Where transfers of personal data outside the EEA are subject to the GDPR, the requirements
          of Chapter V must be met. Please contact the project operator for information about the
          safeguards relevant to a particular transfer.
        </p>
        <p>
          The project does not sell personal information or use it for targeted advertising. It does
          not transmit the simulated orders to payment, shipping or fulfilment providers.
        </p>
      </section>

      <section class="statement-card">
        <h2>12. Data Security and Automated Decisions</h2>
        <p>
          The website is served over HTTPS on its public GitHub Pages deployment. The project limits
          data collection by avoiding a customer database and keeping demonstration form data in the
          browser. Browser storage is not intended for sensitive personal information.
        </p>
        <p>
          No automated individual decisions producing legal or similarly significant effects are
          made through this demonstration. Analytics is used for website statistics, not for
          customer profiling.
        </p>
      </section>

      <section class="statement-card">
        <h2>13. Your Data Protection Rights</h2>
        <p>
          Subject to the conditions laid down in the GDPR, you have the following rights regarding
          personal data:
        </p>
        <ul>
          <li>Access to your personal data (Article 15).</li>
          <li>Correction of inaccurate personal data (Article 16).</li>
          <li>Erasure of personal data (Article 17).</li>
          <li>Restriction of processing (Article 18).</li>
          <li>Data portability, where applicable (Article 20).</li>
          <li>Objection to processing based on legitimate interests (Article 21).</li>
          <li>Protection against certain solely automated decisions (Article 22).</li>
          <li>Withdrawal of consent at any time (Article 7(3)).</li>
        </ul>
        <p>
          To exercise these rights, contact the responsible person identified in Section 2. If
          information has been irreversibly anonymised, individual records may no longer be
          identifiable.
        </p>

        <h3>Right to lodge a complaint</h3>
        <p>
          Under Article 77 GDPR, you may lodge a complaint with a competent data protection
          supervisory authority, in particular in the EU Member State where you live, work or where
          the alleged infringement occurred. In Austria, the relevant authority is the Austrian Data
          Protection Authority (Österreichische Datenschutzbehörde).
        </p>
        <p>
          <a href="https://dsb.gv.at/">Austrian Data Protection Authority</a>
          ·
          <a href="https://dsb.gv.at/eingabe-an-die-dsb/beschwerde">Complaint procedure</a>
        </p>
      </section>

      <section class="statement-card">
        <h2>14. Changes to This Privacy Policy</h2>
        <p>
          This policy may be updated when the project introduces new features, changes its external
          services or modifies the way personal data is handled. The date at the top of this page
          identifies the latest version.
        </p>
        <p>
          Where a change requires new consent, you will be asked to make a new choice before the
          changed optional processing begins.
        </p>
        <p>
          Further project information is available in our
          <RouterLink to="/imprint">Imprint</RouterLink>.
        </p>
      </section>
    </div>
  </main>
</template>

<style scoped>
.privacy-page {
  width: var(--container-width, 90%);
  max-width: var(--max-width, 1600px);
  min-width: 0;
  margin: 0 auto;
  padding: 3rem 0 5rem;
  overflow-wrap: anywhere;
}

.page-heading {
  margin-bottom: 3rem;
}

.eyebrow {
  color: var(--color-accent);
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.12em;
}

.page-heading h1 {
  margin: 0.5rem 0 1rem;
  font-size: 3rem;
  line-height: 1.2;
  color: var(--color-text);
}

.page-heading p {
  color: var(--color-text-muted);
  line-height: 1.8;
}

.last-updated {
  margin-top: 0.75rem;
  font-size: 0.875rem;
}

.statement-content {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.statement-card {
  min-width: 0;
  padding: 2rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 1rem;
}

.statement-card h2 {
  margin: 0 0 1rem;
  color: var(--color-text);
  font-size: 1.5rem;
  line-height: 1.35;
}

.statement-card h3 {
  margin: 1.5rem 0 0.75rem;
  font-size: 1.125rem;
  color: var(--color-text);
}

.statement-card p,
.statement-card ul,
.statement-card dd {
  color: var(--color-text-muted);
  line-height: 1.8;
}

.statement-card p {
  margin: 0 0 1rem;
}

.statement-card p:last-child {
  margin-bottom: 0;
}

.statement-card ul {
  margin: 0.75rem 0 1rem;
  padding-inline-start: 1.5rem;
}

.statement-card li {
  margin-bottom: 0.35rem;
}

.statement-card strong,
.information-list dt {
  color: var(--color-text);
}

.information-list {
  margin: 1rem 0;
}

.information-list dt {
  font-weight: 600;
}

.information-list dd {
  margin: 0.25rem 0 1rem;
}

.statement-card a {
  color: var(--color-accent);
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.preferences-button {
  max-width: 100%;
  min-height: 44px;
  margin-top: 0.5rem;
  padding: 0.75rem 1rem;
  background: transparent;
  border: 1px solid var(--color-accent);
  border-radius: 0.5rem;
  color: var(--color-accent);
  font: inherit;
  font-weight: 600;
  overflow-wrap: anywhere;
  cursor: pointer;
}

.preferences-button:hover {
  background: var(--color-accent);
  color: var(--color-surface);
}

.preferences-button:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 4px;
}

@media (max-width: 600px) {
  .privacy-page {
    padding: 2rem 0 3rem;
  }

  .page-heading {
    margin-bottom: 2rem;
  }

  .page-heading h1 {
    font-size: 2rem;
  }

  .statement-card {
    padding: 1.25rem;
  }

  .statement-card h2 {
    font-size: 1.25rem;
  }
}
</style>
