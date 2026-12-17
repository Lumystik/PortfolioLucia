import { Link } from 'react-router-dom';
import { Linkedin, Mail } from 'lucide-react';
import { Button } from '@/src/components/ui/button';

// The `dark` class switches every shadcn colour below to its dark value, so no colour is set by hand here.
export function Footer() {
  return (
    <footer className="dark bg-black pt-16 pb-10 text-foreground md:pt-20">
      <div className="mx-auto flex max-w-7xl flex-col px-6 gap-16 md:gap-24">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div className="flex max-w-md flex-col gap-3">
            <p className="text-xl leading-snug font-medium md:text-2xl">I turn ideas into interactive and aesthetic systems.</p>
            <p className="text-muted-foreground">Website programmed by me in HTML, CSS, React</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button asChild variant="ghost"><Link to="/#work">Work</Link></Button>
            <Button asChild variant="ghost"><Link to="/#about">About</Link></Button>
            <Button asChild variant="ghost"><Link to="/#contact">Contact</Link></Button>
            <Button asChild variant="ghost" size="icon">
              <a href="https://www.linkedin.com/in/lucia-medina-galan" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin /></a>
            </Button>
            <Button asChild variant="ghost" size="icon">
              <a href="mailto:lu_1829med@outlook.com" aria-label="Email"><Mail /></a>
            </Button>
          </div>
        </div>
        <p aria-hidden="true" className="flex w-full justify-between text-[11.5vw] leading-[0.8] font-medium tracking-tighter whitespace-nowrap md:text-[10vw] lg:text-[9vw] xl:text-[115px]">
          {'LUCÍA'.split('').map((char, i) => <span key={`first-${i}`}>{char}</span>)}
          <span className="w-[4vw] md:w-[3vw]" />
          {'MEDINA'.split('').map((char, i) => <span key={`last-${i}`}>{char}</span>)}
        </p>
      </div>
    </footer>
  );
}
