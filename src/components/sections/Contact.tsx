import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { Sheet } from "../Sheet";
import { Reveal } from "../Reveal";
import { ContactForm } from "../ContactForm";
import { CopyEmail } from "../CopyEmail";
import { email, resumeFile, socialLinks } from "@/content/social-links";

export function Contact({ index, total }: { index: number; total: number }) {
  const links = socialLinks.filter((s) => s.href);
  return (
    <Sheet
      id="contact"
      index={index}
      total={total}
      label="Contact"
      title={<>Let&rsquo;s talk<br /><span className="italic text-ink-2">engineering.</span></>}
      lede="Roles, research, technical content or a problem worth working through from first principles. Email is the fastest route."
    >
      <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-6">
          <p className="annot">Email</p>
          <div className="mt-3 flex flex-wrap items-center gap-4">
            <a href={`mailto:${email}`} data-cursor="write" className="link-draw display break-all text-[clamp(1.9rem,4.2vw,3.4rem)] leading-none text-ink">
              {email}
            </a>
            <CopyEmail email={email} />
          </div>

          <ul className="mt-14 border-t border-line">
            {links.map((l) => (
              <li key={l.label} className="border-b border-line">
                <a href={l.href} target="_blank" rel="noopener noreferrer" data-cursor="open" className="group flex items-center justify-between py-5">
                  <span>
                    <span className="block text-lg text-ink">{l.label}</span>
                    {l.handle && <span className="font-mono text-xs text-muted">{l.handle}</span>}
                  </span>
                  <ArrowUpRight size={20} strokeWidth={1.25} className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
            <li className="border-b border-line">
              <a href={resumeFile} download data-cursor="pdf" className="group flex items-center justify-between py-5">
                <span>
                  <span className="block text-lg text-ink">Resume</span>
                  <span className="font-mono text-xs text-muted">PDF · one page</span>
                </span>
                <ArrowDownToLine size={20} strokeWidth={1.25} className="text-muted transition-transform group-hover:translate-y-0.5 group-hover:text-accent" />
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal className="lg:col-span-6" delay={0.08}>
          <div className="border border-line bg-bg-2/60 p-6 md:p-10">
            <p className="annot text-ink-2">Or leave a message</p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </div>
    </Sheet>
  );
}
