import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { contactEmails, contactPhone } from "@/content/contact";

export function ContactDetails() {
  return (
    <section className="contact-details" aria-labelledby="contact-details-title">
      <div className="contact-details__inner page-container">
        <header>
          <p className="section-eyebrow">Direct contact</p>
          <h2 id="contact-details-title">Reach the organization directly.</h2>
        </header>

        <div className="contact-details__emails">
          {contactEmails.map((email) => (
            <a
              href={`mailto:${email.address}`}
              key={email.address}
              aria-label={`Email Undergraduate HUB at ${email.address}`}
            >
              <Mail aria-hidden="true" size={18} />
              <span>
                <small>{email.label}</small>
                {email.address}
              </span>
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          ))}
        </div>

        <div className="contact-details__phone">
          <a href={contactPhone.href} aria-label={`Call Undergraduate HUB at ${contactPhone.display}`}>
            <Phone aria-hidden="true" size={18} />
            <span>
              <small>Phone</small>
              {contactPhone.display}
            </span>
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
          <p>{contactPhone.status}</p>
        </div>
      </div>
    </section>
  );
}
