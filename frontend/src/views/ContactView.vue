<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { Headphones, ShoppingBag, MessageSquare, Send, CircleCheck } from '@lucide/vue'
import type { ContactMessage, ContactSubject } from '@/types/contactMessage'

const submitted = ref(false)

const contact = reactive<ContactMessage>({
  firstName: '',
  lastName: '',
  email: '',
  subject: '',
  message: '',
})

const topics = [
  {
    value: 'support',
    title: 'Technical support',
    description: 'Questions about installation, algorithms and software functionality.',
    icon: Headphones,
  },
  {
    value: 'sales',
    title: 'Sales inquiries',
    description: 'Questions about products and purchases.',
    icon: ShoppingBag,
  },
  {
    value: 'general',
    title: 'General inquiries',
    description: 'Feedback, suggestions and other questions.',
    icon: MessageSquare,
  },
] as const

const emailValid = computed(() => {
  const emailRegex =
    /^[a-zA-Z0-9_%+-]+(?:\.[a-zA-Z0-9_%+-]+)*@(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/
  return emailRegex.test(contact.email)
})

const formValid = computed(() => {
  return (
    contact.firstName.trim().length > 0 &&
    contact.lastName.trim().length > 0 &&
    emailValid.value &&
    contact.subject !== '' &&
    contact.message.trim().length >= 10
  )
})

function selectSubject(subject: ContactSubject) {
  contact.subject = subject
  submitted.value = false
}

function submitMessage() {
  if (!formValid.value) {
    return
  }

  Object.assign(contact, {
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: '',
  })

  submitted.value = true
}
</script>

<template>
  <main class="contact-page">
    <header class="page-heading">
      <span class="eyebrow">GET IN TOUCH</span>
      <h1>How can we help?</h1>
      <p>Have questions about WorldGen Studio? We'd love to hear from you.</p>
    </header>

    <div class="contact-layout">
      <section class="contact-information">
        <button
          v-for="topic in topics"
          :key="topic.value"
          type="button"
          class="contact-card"
          :class="{ selected: contact.subject === topic.value }"
          @click="selectSubject(topic.value)"
        >
          <span class="contact-card-header">
            <span class="contact-icon">
              <component :is="topic.icon" :size="28" />
            </span>
            <CircleCheck v-if="contact.subject === topic.value" class="selected-icon" :size="24" />
          </span>
          <span class="contact-card-title">{{ topic.title }}</span>
          <span class="contact-card-description">{{ topic.description }}</span>
        </button>
      </section>

      <section class="contact-form">
        <h2>Send us a message</h2>
        <p class="simulation-note intro-note">
          University project. Please use fictional information. No actual message will be sent.
        </p>

        <form
          @submit.prevent="submitMessage"
          @input="submitted = false"
          @change="submitted = false"
        >
          <div class="form-grid">
            <div class="form-field">
              <label for="firstName">First name</label>
              <input
                id="firstName"
                v-model.trim="contact.firstName"
                type="text"
                placeholder="John"
                required
              />
            </div>

            <div class="form-field">
              <label for="lastName">Last name</label>
              <input
                id="lastName"
                v-model.trim="contact.lastName"
                type="text"
                placeholder="Doe"
                required
              />
            </div>

            <div class="form-field full-width">
              <label for="email">Email address</label>
              <input
                id="email"
                v-model.trim="contact.email"
                type="email"
                placeholder="john@example.com"
                :class="{ 'invalid-input': contact.email && !emailValid }"
                required
              />
              <p v-if="contact.email && !emailValid" class="error-message">
                Please enter a valid email address.
              </p>
            </div>

            <div class="form-field full-width">
              <label for="subject">Subject</label>
              <select id="subject" v-model="contact.subject" required>
                <option disabled value="">Select a topic</option>
                <option value="support">Technical support</option>
                <option value="sales">Sales inquiry</option>
                <option value="general">General inquiry</option>
                <option value="feedback">Feedback</option>
              </select>
            </div>

            <div class="form-field full-width">
              <label for="message">Message</label>
              <textarea
                id="message"
                v-model.trim="contact.message"
                placeholder="How can we help you?"
                rows="6"
                minlength="10"
                required
              ></textarea>
              <p v-if="contact.message && contact.message.trim().length < 10" class="error-message">
                Please enter at least 10 characters.
              </p>
            </div>
          </div>

          <button type="submit" class="submit-button" :disabled="!formValid">
            <Send :size="20" />
            Send demo message
          </button>

          <div v-if="submitted" class="success-message">
            <CircleCheck :size="24" />
            <div>
              <strong>Simulation completed</strong>
              <p>Your demo message has been processed locally. No message was sent.</p>
            </div>
          </div>
        </form>
      </section>
    </div>
  </main>
</template>

<style scoped>
.contact-page {
  width: var(--container-width, 90%);
  max-width: var(--max-width, 1600px);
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
}

.page-heading p {
  color: var(--color-text-muted);
  font-size: 1.125rem;
}

.contact-layout {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
  gap: 2rem;
  align-items: stretch;
}

.contact-information {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  min-width: 0;
}

.contact-information .contact-card,
.contact-form {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 1rem;
  padding: 2rem;
  min-width: 0;
}

.contact-information .contact-card {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  width: 100%;
  gap: 0.75rem;
  color: var(--color-text);
  text-align: left;
  font: inherit;
  cursor: pointer;
  transition:
    background 0.2s ease,
    border-color 0.2s ease;
}

.contact-information .contact-card:hover {
  border-color: var(--color-accent);
}

.contact-information .contact-card.selected {
  border-color: var(--color-accent);
  background: #55d6a012;
}

.contact-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.contact-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3.5rem;
  height: 3.5rem;
  background: #55d6a015;
  color: var(--color-accent);
  border-radius: 0.75rem;
}

.selected-icon {
  color: var(--color-accent);
  flex-shrink: 0;
}

.contact-card-title {
  font-size: 1.5rem;
  font-weight: 700;
}

.contact-card.selected .contact-card-title {
  color: var(--color-accent);
}

.contact-card-description {
  color: var(--color-text-muted);
  line-height: 1.7;
}

.contact-form h2 {
  font-size: 1.75rem;
  margin: 0 0 1rem;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  min-width: 0;
}

.full-width {
  grid-column: 1 / -1;
}

.form-field label {
  font-weight: 600;
}

.form-field input,
.form-field select,
.form-field textarea {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  padding: 0.9rem 1rem;
  background: var(--color-background);
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: 0.5rem;
  font: inherit;
}

.form-field textarea {
  min-height: 10rem;
  resize: vertical;
}

.form-field select {
  cursor: pointer;
}

.form-field input:focus,
.form-field select:focus,
.form-field textarea:focus {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.form-field input.invalid-input {
  border-color: #ef7777;
}

.form-field input.invalid-input:focus {
  outline-color: #ef7777;
}

.contact-form .submit-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  width: 100%;
  padding: 1rem 1.5rem;
  margin-top: 2rem;
  background: var(--color-accent);
  color: #101c19;
  border: none;
  border-radius: 0.5rem;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}

.contact-form .submit-button:hover:not(:disabled) {
  filter: brightness(1.1);
}

.contact-form .submit-button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.error-message {
  color: #ef7777;
  font-size: 0.875rem;
  margin: 0;
}

.success-message {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.25rem;
  margin-top: 1.5rem;
  background: #55d6a010;
  color: var(--color-accent);
  border: 1px solid var(--color-accent);
  border-radius: 0.75rem;
}

.success-message svg {
  flex-shrink: 0;
}

.success-message p {
  color: var(--color-text-muted);
  margin: 0.25rem 0 0;
}

.simulation-note {
  color: var(--color-text-muted);
  font-size: 0.875rem;
  margin: 0 0 1.5rem;
}

@media (max-width: 1000px) {
  .contact-layout {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 600px) {
  .form-grid {
    grid-template-columns: 1fr;
  }

  .contact-information .contact-card,
  .contact-form {
    padding: 1.25rem;
  }

  .page-heading h1 {
    font-size: 2rem;
  }
}
</style>
