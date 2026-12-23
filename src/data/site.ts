/** Contact details and links. Change them here and the whole site follows. */
export const site = {
  name: "Himanshu Dadhich",
  email: "himanshud30@gmail.com",
  /** Country code first, digits only. Used for every WhatsApp button. */
  whatsapp: "919829882745",
  /** Every "Book a call" button opens this. */
  calendly: "https://calendly.com/himanshud30/30min",
  tlr: "https://tlr-website.vercel.app/",
  instagram: "https://www.instagram.com/himanshud30",
  youtube: "https://www.youtube.com/@himanshudadhich2785",
  linkedin: "https://www.linkedin.com/in/himanshudadhich30/",
} as const;

export const whatsappLink = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
export const whatsapp = whatsappLink("Hi Himanshu, I found you through your website.");

/** Named after the clip label colours in an edit. */
export type Tone = "blue" | "mango" | "teal" | "violet" | "rose" | "saffron";
