export type ContactSubject = 'support' | 'sales' | 'general' | 'feedback'

export interface ContactMessage {
  firstName: string
  lastName: string
  email: string
  subject: ContactSubject | ''
  message: string
}
