import type { Metadata } from 'next';
import ContactForm from '@/components/contact/contact-form';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with me',
};

export default function ContactPage() {
  return <ContactForm />;
}
