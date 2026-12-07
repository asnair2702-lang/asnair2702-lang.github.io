/**
 * SOCIAL LINKS — add, remove or reorder freely.
 * Set `href` to "" to hide a link.
 */

export type SocialLink = { label: string; handle: string; href: string };

export const email = "asnair2702@gmail.com";

export const socialLinks: SocialLink[] = [
  {
    label: "LinkedIn",
    handle: "in/abhishek-s-nair",
    href: "https://www.linkedin.com/in/abhishek-s-nair",
  },
  {
    label: "GitHub",
    handle: "asnair2702-lang",
    href: "https://github.com/asnair2702-lang",
  },
];

/** Public resume file in /public. Replace the PDF to update it. */
export const resumeFile = "/Abhishek_S_Nair_Resume.pdf";

/**
 * Contact form: create a free access key at https://web3forms.com
 * and set NEXT_PUBLIC_WEB3FORMS_KEY in your hosting settings.
 * Without a key the form opens the visitor's email app instead.
 */
export const contactFormKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";
