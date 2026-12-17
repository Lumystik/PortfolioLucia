export function About() {
  return (
    <section id="about" className="w-full bg-background py-20 text-foreground md:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 md:grid-cols-3 md:gap-12">
        <h2 className="text-xl font-medium md:text-2xl">About</h2>
        <div className="flex max-w-2xl flex-col gap-5 text-xl leading-snug md:col-span-2 md:text-2xl">
          <p>I started my career designing and coding interactive experiences.</p>
          <p>
            Now I’m a Product & Interaction Designer who combines user research and UI strategic design to translate complex problems into digital products that are easy to understand and use.
          </p>
        </div>
      </div>
    </section>
  );
}
