import { Button } from '@/src/components/ui/button';

export function Contact() {
  return (
    <section id="contact" className="w-full bg-background py-20 text-foreground md:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 md:grid-cols-3 md:gap-12">
        <h2 className="text-xl font-medium md:text-2xl">Contact</h2>
        <div className="flex flex-col items-start gap-8 md:col-span-2">
          <a
            href="mailto:lu_1829med@outlook.com"
            className="text-[clamp(20px,5.6vw,40px)] font-medium tracking-tight underline decoration-border decoration-2 underline-offset-8 hover:decoration-current"
          >
            luciamedinagalan@outlook.com
          </a>
          <Button asChild variant="outline">
            <a href="https://www.linkedin.com/in/lucia-medina-galan" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
