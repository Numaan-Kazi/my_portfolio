import { Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import { socialIcons } from "@/components/ui/socialIcons";
import Terminal from "@/components/contact/Terminal";
import ContactForm from "@/components/contact/ContactForm";
import contact from "@/data/contact.json";
import profile from "@/data/profile.json";

const icons: Record<string, LucideIcon> = {
  pin: MapPin,
  mail: Mail,
  phone: Phone,
};

export default function Contact() {
  return (
    <Section
      id="contact"
      title={contact.title}
      subtitle={contact.subtitle}
      blob="left"
    >
      <div className="grid lg:grid-cols-2 gap-8">
        <Reveal>
          <Terminal />
        </Reveal>

        <div>
          {/* <h3 className="mb-3 text-lg font-bold">{contact.connectTitle}</h3> */}
          <ul className="space-y-4">
            {profile.socials
              .filter(({ platform }) => platform !== "email")
              .map(({ platform, label, handle, url }) => {
                const Icon = socialIcons[platform] ?? Mail;
                return (
                  <li key={platform}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      className="card card-hover flex items-center gap-4 p-4"
                    >
                      <Icon size={20} className="text-accent" />
                      <span className="font-semibold">{label}</span>
                      <span className="ml-auto text-sm text-muted">
                        {handle}
                      </span>
                    </a>
                  </li>
                );
              })}
          </ul>
        </div>
        {/* <div>
          <h3 className="mb-3 text-lg font-bold">
            {contact.availabilityTitle}
          </h3>
          <ul className="flex flex-col gap-4">
            {contact.availability.map((item) => (
              <li key={item} className="card px-4 py-2 text-sm">
                <span className="mr-2 text-accent">●</span>
                {item}
              </li>
            ))}
          </ul>
        </div> */}
      </div>

      <div className="mt-14 grid gap-8 lg:grid-cols-2 ">
        <Reveal className="space-y-8 ">
          <ul className="space-y-3">
            {contact.details.map(({ icon, label, value, hint, href }) => {
              const Icon = icons[icon] ?? Mail;
              return (
                <li key={label}>
                  <a
                    href={href}
                    className="card card-hover flex items-center gap-4 p-4"
                  >
                    <span className="icon-chip h-12 w-12">
                      <Icon size={20} />
                    </span>
                    <span>
                      <span className="block text-sm text-muted">{label}</span>
                      <span className="block font-semibold">{value}</span>
                      <span className="block text-xs text-muted">{hint}</span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
          {/* 
          <div>
            <h3 className="mb-3 text-lg font-bold">
              {contact.availabilityTitle}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {contact.availability.map((item) => (
                <li key={item} className="card px-4 py-2 text-sm">
                  <span className="mr-2 text-accent">●</span>
                  {item}
                </li>
              ))}
            </ul>
          </div> */}

          {/* <div>
            <h3 className="mb-3 text-lg font-bold">{contact.connectTitle}</h3>
            <ul className="space-y-3">
              {profile.socials
                .filter(({ platform }) => platform !== "email")
                .map(({ platform, label, handle, url }) => {
                  const Icon = socialIcons[platform] ?? Mail;
                  return (
                    <li key={platform}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="card card-hover flex items-center gap-4 p-4"
                      >
                        <Icon size={20} className="text-accent" />
                        <span className="font-semibold">{label}</span>
                        <span className="ml-auto text-sm text-muted">
                          {handle}
                        </span>
                      </a>
                    </li>
                  );
                })}
            </ul>
          </div> */}

          <div>
            <h3 className="mb-3 text-lg font-bold">
              {contact.availabilityTitle}
            </h3>
            <ul className="flex flex-col gap-4">
              {contact.availability.map((item) => (
                <li key={item} className="card px-4 py-2 text-sm">
                  <span className="mr-2 text-accent">●</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="card p-6 sm:p-8">
            <h3 className="gradient-text mb-6 text-2xl font-bold">
              {contact.formTitle}
            </h3>
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
