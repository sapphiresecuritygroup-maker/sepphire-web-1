/**
 * Single source of truth for Sapphire Security business facts.
 * Mirrors agents/sapphire/CLAUDE.md. Never hard-code phone / email / hours
 * in components — import from here so updates propagate.
 */
export const site = {
  name: "Sapphire Security",
  legalName: "Sapphire Security Group",
  owner: "Sol Cohen",
  established: 2016,
  serviceArea: "All of Connecticut",
  phone: {
    display: "(203) 667-1564",
    tel: "+12036671564",
  },
  email: "sapphiresecuritygroup@gmail.com",
  hours: [
    { day: "Mon–Fri", time: "8:00 AM – 6:00 PM" },
    { day: "Saturday", time: "9:00 AM – 3:00 PM" },
    { day: "Sunday", time: "By appointment / emergency" },
  ],
  taglines: {
    home: "Solid as Sapphire. Secure as Stone.",
    security: "Smart. Secure. Sapphire.",
    lowVoltage: "Precision Wiring. Proven Protection.",
  },
  nav: {
    primary: [
      { label: "Security", href: "/security" },
      { label: "Low Voltage", href: "/low-voltage" },
      { label: "Maintenance", href: "/maintenance" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
    services: [
      { label: "Security & Surveillance", href: "/security", note: "Cameras, intercoms, access" },
      { label: "Low Voltage & Cabling", href: "/low-voltage", note: "Cat6, fiber, network" },
      { label: "Maintenance & Support", href: "/maintenance", note: "Service, retrofit, repair" },
    ],
  },
  trust: {
    cert: "Akuvox Certified Installer",
    certId: "AKV-SC-98765",
    certDate: "October 2024",
  },
} as const;

export const telHref = `tel:${site.phone.tel}`;
export const smsHref = `sms:${site.phone.tel}`;
export const mailHref = `mailto:${site.email}`;
