import { Link } from 'react-router-dom';
import cezThumb from '../../images/cez/home.jpg';

export const projects = [
  {
    id: "soc",
    title: "Agentic SOC",
    tags: "Cybersecurity",
    description: "Agentic SOC for Analysts and Executives. In partnership with Google.",
    image: "https://github.com/Lumystik/PortfolioLucia/blob/main/images/Orange Gradient Modern Laptop Mockup Instagram Post (826 x 428 px).png?raw=true",
    link: "/project/soc"
  },
  {
    id: "museon",
    title: "MUSE*ON",
    tags: "UX/UI",
    description: "An all-in-one platform for small museum teams, designed to streamline daily workflows, centralize institutional management, and make better use of limited resources.",
    image: "https://github.com/Lumystik/PortfolioLucia/blob/8a3e89318c7d3489181d87c40888a772a070fe9a/images/museon_m.png?raw=true",
    link: "/project/museon"
  },
  {
    id: "art-beyond-dimension",
    title: "Art Beyond Dimension",
    tags: "UX/UI",
    description: "An interactive museum concept that uses AI (GANs) to let visitors explore, transform, and personalize artworks, creating a more engaging and memorable experience.",
    image: "https://github.com/Lumystik/PortfolioLucia/blob/5d660d2c73f00e82faad2c680dcc90c630cce92b/images/thumbbeyond.jpg?raw=true",
    link: "/project/art-beyond-dimension"
  },
  {
    id: "films-foundation",
    title: "Films Foundation",
    tags: "UI",
    description: "A redesign of Cineteca Milano’s digital platform, including a design system and web/mobile interfaces, focused on improving usability, accessibility, and content organization.",
    image: "https://github.com/Lumystik/PortfolioLucia/blob/99a3aa0ebe21f3353b295d194bbfce9c00d460c0/images/thumbcinema.jpg?raw=true",
    link: "/project/films-foundation"
  },
  {
    id: "seedtag",
    title: "Seedtag",
    tags: "Creative Ads",
    description: "Interactive ad creatives for global brands.",
    image: "https://github.com/Lumystik/PortfolioLucia/blob/main/images/carseedtag2.png?raw=true",
    link: "/project/seedtag"
  },
  {
    id: "cez",
    title: "CEZ Architetti",
    tags: "Web design & development",
    description: "The website of an architecture studio in South Tyrol, in three languages, with a dashboard the studio uses to update it. Designed and built by me.",
    image: cezThumb,
    link: "/project/cez"
  },
  {
    id: "pixela",
    title: "Pixela",
    tags: "Game Dev",
    description: "Videogame Demo made in Unity",
    image: "https://github.com/Lumystik/PortfolioLucia/blob/main/images/pixela.png?raw=true",
    link: "/project/pixela"
  }
];

export function Work() {
  return (
    <section id="work" className="w-full bg-background pb-20 text-foreground md:pb-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 md:gap-10">
        <h2 className="text-3xl font-medium tracking-tight md:text-5xl">Selected work</h2>
        <ul className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 md:gap-y-20">
          {projects.map((project) => (
            <li key={project.id}>
              <Link to={project.link} className="group flex flex-col gap-5">
                <img src={project.image} alt="" loading="lazy" className="aspect-video w-full rounded-sm bg-muted object-cover" />
                <div className="flex flex-col gap-2">
                  <div className="flex items-baseline justify-between gap-6">
                    <h3 className="text-2xl font-medium tracking-tight underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-current">{project.title}</h3>
                    <span className="shrink-0 text-muted-foreground">{project.tags}</span>
                  </div>
                  <p className="max-w-prose leading-relaxed text-muted-foreground">{project.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
