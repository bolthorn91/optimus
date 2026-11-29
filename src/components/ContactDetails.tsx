import { PendingValue } from '@/components/PendingValue';
import { CONTACT } from '@/content/contact';

import './contact-details.css';

export function ContactDetails() {
  return (
    <address data-contact-details>
      <p>{CONTACT.confidential}</p>
      <p>
        {CONTACT.spainPhone.label}: <a href={CONTACT.spainPhone.href}>{CONTACT.spainPhone.value}</a>
      </p>
      <p>
        <PendingValue debtId={CONTACT.argentinaPhone.debtId} label={CONTACT.argentinaPhone.label} />
      </p>
      <p>
        {CONTACT.email.label}: <a href={CONTACT.email.href}>{CONTACT.email.value}</a>
      </p>
      <p>
        <PendingValue debtId={CONTACT.domain.debtId} label={CONTACT.domain.label} />
      </p>
      <p className="contact-details__socials">
        {CONTACT.socials.label}:{' '}
        {CONTACT.socials.links.map((link, index) => (
          <span key={link.href}>
            {index > 0 ? ' · ' : null}
            <a data-social href={link.href} rel="noreferrer" target="_blank">
              {link.label}
            </a>
          </span>
        ))}
      </p>
    </address>
  );
}
