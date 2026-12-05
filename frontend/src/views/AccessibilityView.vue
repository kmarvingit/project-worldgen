<script setup lang="ts">
import { Accessibility, Mail } from '@lucide/vue'
</script>

<template>
  <main class="accessibility-page">
    <header class="page-heading">
      <span class="eyebrow">ACCESSIBILITY</span>

      <h1>Accessibility Statement</h1>

      <p>Our commitment to an accessible and inclusive digital experience.</p>
    </header>

    <div class="statement-content">
      <section class="statement-card">
        <div class="section-heading">
          <Accessibility :size="28" aria-hidden="true" />
          <h2>Commitment to accessibility</h2>
        </div>

        <p>
          Project WorldGen is committed to making its website accessible to all users, including
          people with disabilities.
        </p>

        <p>
          At Project WorldGen, we are aware of our responsibility towards accessibility and
          inclusion. Our commitment to accessibility forms the foundation of both our design and our
          corporate philosophy. As our company continues to grow, we also aim to create an inclusive
          working environment and provide people with disabilities with equal employment
          opportunities. This accessibility statement applies to the entire Project WorldGen
          webshop.
        </p>
        <p>
          This website was developed as part of a university project at TU Wien and aims to conform
          to the Web Content Accessibility Guidelines (WCAG) 2.2, Level AA. (5th December 2026)
        </p>
      </section>

      <section class="statement-card">
        <h2>Compliance status</h2>

        <p>
          Accessibility has been considered throughout the design and development of this website.
        </p>

        <p>Full compliance with WCAG 2.2 Level AA has been verified.</p>
      </section>

      <section class="statement-card">
        <h2>Accessibility measures</h2>

        <p>The following accessibility measures have been implemented:</p>

        <ul>
          <li>Semantic HTML and structured headings.</li>

          <li>Keyboard-accessible navigation and controls.</li>

          <li>Visible keyboard focus indicators.</li>

          <li>A skip link to the main content.</li>

          <li>Responsive layouts supporting different screen sizes and browser zoom.</li>

          <li>Light and dark colour themes.</li>

          <li>Alternative text for informative images.</li>

          <li>Accessible form labels and instructions.</li>

          <li>Descriptive error messages and suggestions for correcting invalid input.</li>

          <li>
            An order review step allowing users to review and correct their information before
            confirming an order.
          </li>

          <li>Preservation of previously entered information throughout the checkout process.</li>

          <li>Multiple navigation options through the header and footer.</li>
        </ul>
      </section>

      <section class="statement-card">
        <h2>Assessment method</h2>

        <p>Accessibility is assessed through self-evaluation based on WCAG 2.2 Level AA.</p>

        <p>
          The assessment process includes automated accessibility checks, manual inspection and
          functional testing.
        </p>
      </section>

      <section class="statement-card">
        <div class="section-heading">
          <Mail :size="24" aria-hidden="true" />
          <h2>Feedback and contact</h2>
        </div>

        <p>We welcome feedback regarding accessibility barriers and potential improvements.</p>

        <p>
          Further information about contacting Project WorldGen is available on our
          <RouterLink to="/contact">Contact page</RouterLink>.
        </p>

        <p class="simulation-note">
          Please note that this website is a university demonstration project. The contact form does
          not transmit actual messages.
        </p>
      </section>

      <section class="statement-card">
        <h2>Enforcement Procedure</h2>

        <p>
          If you encounter accessibility barriers and are not satisfied with our response, you may
          contact the Austrian Social Ministry Service (Sozialministeriumservice), which is
          responsible for market surveillance under the Austrian Accessibility Act
          (Barrierefreiheitsgesetz – BaFG). Under the BaFG, microenterprises providing services are
          exempt from the accessibility requirements if they employ fewer than ten people and have
          an annual turnover or annual balance sheet total not exceeding EUR 2 million. Regardless
          of any applicable legal exemptions, Project WorldGen remains committed to accessibility
          and continuously aims to improve the accessibility of its services. Further information:
          <a
            href="https://www.sozialministeriumservice.at/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Austrian Social Ministry Service (SMS)
          </a>
        </p>
      </section>

      <section class="statement-card">
        <h2>Preparation of this statement</h2>

        <dl class="statement-details">
          <div>
            <dt>Date of preparation</dt>
            <dd>
              <time datetime="2026-12-05"> 5 December 2026 </time>
            </dd>
          </div>

          <div>
            <dt>Accessibility standard</dt>
            <dd>WCAG 2.2 Level AA</dd>
          </div>

          <div>
            <dt>Assessment method</dt>
            <dd>Self-assessment</dd>
          </div>
        </dl>
      </section>
    </div>
  </main>
</template>

<style scoped>
.accessibility-page {
  width: var(--container-width, 90%);
  margin: 0 auto;
  padding: 3rem 0 5rem;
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
  font-size: 3rem;
  line-height: 1.2;
  margin: 0.75rem 0;
  overflow-wrap: anywhere;
}

.page-heading p {
  color: var(--color-text-muted);
  font-size: 1.125rem;
}

.statement-content {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.statement-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 1rem;
  padding: 2rem;
  min-width: 0;
  overflow-wrap: anywhere;
}

.statement-card h2 {
  font-size: 1.5rem;
  line-height: 1.3;
  margin: 0 0 1rem;
}

.section-heading {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.section-heading h2 {
  margin: 0;
}

.section-heading svg {
  color: var(--color-accent);
  flex-shrink: 0;
}

.statement-card p,
.statement-card li {
  color: var(--color-text-muted);
  line-height: 1.8;
}

.statement-card p:last-child {
  margin-bottom: 0;
}

.statement-card ul {
  padding-left: 1.5rem;
  margin-bottom: 0;
}

.statement-card li {
  margin-bottom: 0.5rem;
}

.statement-card a {
  color: var(--color-accent);
  text-decoration: underline;
}

.statement-details {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 0;
}

.statement-details dt {
  font-weight: 600;
}

.statement-details dd {
  margin: 0.25rem 0 0;
  color: var(--color-text-muted);
}

.simulation-note {
  font-size: 0.875rem;
}

@media (max-width: 600px) {
  .accessibility-page {
    padding: 2rem 0 3rem;
  }

  .page-heading h1 {
    font-size: 2rem;
  }

  .statement-card {
    padding: 1.25rem;
  }
}
</style>
