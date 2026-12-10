import { ContactForm } from "./contact-form";
import { ArrowUpRight, Eyebrow, Plate, Rise } from "./motion";

const beliefSpecs: [string, string][] = [
  ["The physical world", "Parts that are cut, fitted, and built to hold"],
  ["A machined part", "Structure, mechanism, material, and the means for new work"],
  ["Machines", "Learn a task, hold a tolerance, and create what comes next"],
  ["What we create", "Should do the same"],
];

const believeSpecs: [string, string][] = [
  ["Inspired by", "The work of making in the physical world"],
  ["Aba researches", "Technologies that learn, adapt, and evolve"],
  ["Alongside", "The people and places they serve"],
  ["Technology should", "Create new possibilities and multiply human ingenuity"],
];

const principleSpecs: [string, string][] = [
  ["This guides", "Our research"],
  ["This guides", "Our products"],
  ["This guides", "Our engineering decisions"],
  ["This guides", "What we choose not to build"],
];

function Specs({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="specs">
      {rows.map(([label, value]) => (
        <div className="spec" key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Showcase({
  id,
  titleId,
  image,
  tone,
  name,
  video,
  sources,
  eyebrow,
  title,
  body,
  cta,
  href,
  rows,
}: {
  id: string;
  titleId: string;
  image: string;
  tone: string;
  name: string;
  video?: { webm: string; mp4: string };
  sources?: { avif?: string; webp?: string };
  eyebrow: string;
  title: string;
  body: string[];
  cta: string;
  href: string;
  rows: [string, string][];
}) {
  return (
    <section className="showcase" id={id} aria-labelledby={titleId}>
      <Plate src={image} tone={tone} name={name} video={video} sources={sources} lazy={Boolean(video)} />
      <div className="showcase__grid">
        <div className="showcase__copy">
          <div className="showcase__lead">
            <Eyebrow>{eyebrow}</Eyebrow>
            <div className="showcase__text">
              <Rise as="h2" id={titleId} text={title} />
              {body.map((paragraph) => (
                <Rise key={paragraph} text={paragraph} />
              ))}
            </div>
          </div>
          <a className="btn-go" href={href}>
            {cta}
            <ArrowUpRight />
          </a>
        </div>
        <Specs rows={rows} />
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main id="main">
      <section className="hero-frame" aria-labelledby="hero-title">
        <Plate
          src="/visuals/aba-hero.jpg"
          video={{ webm: "/visuals/aba-hero.webm", mp4: "/visuals/aba-hero.mp4" }}
          tone="#1a1c14"
          priority
          className="plate--hero"
        >
          <div className="hero__copy">
            <Eyebrow>Our founding belief</Eyebrow>
            <Rise as="h1" id="hero-title" className="hero__title" text="Creation should enable more creation." />
          </div>
          <a className="hero-card" href="#belief">
            <img className="hero-card__img" src="/visuals/aba-part.jpg" alt="" />
            <span className="hero-card__body">
              <span className="hero-card__title">Creation is not an endpoint. It is a beginning.</span>
              <span className="hero-card__go" aria-hidden="true">
                <ArrowUpRight />
              </span>
            </span>
          </a>
        </Plate>
      </section>

      <section className="mission-band" id="mission" aria-labelledby="mission-title">
        <Eyebrow as="h2" id="mission-title">Our mission</Eyebrow>
        <div className="mission-band__body">
          <Rise text="To build intelligent systems that expand the possibilities of creation." />
        </div>
      </section>

      <Showcase
        id="belief"
        titleId="belief-title"
        image="/visuals/aba-arm.webp"
        sources={{ avif: "/visuals/aba-arm.avif", webp: "/visuals/aba-arm.webp" }}
        video={{ webm: "/visuals/aba-arm.webm", mp4: "/visuals/aba-arm.mp4" }}
        tone="#070707"
        name="Belief"
        eyebrow="Founding belief"
        title="Creation is not an endpoint. It is a beginning."
        body={[
          "Making in the physical world gives rise to parts that are cut, fitted, and built to hold, and that make other things possible. A machined part becomes structure, mechanism, material, and the means for new work. Machines learn a task, hold a tolerance, and create conditions for what comes next.",
          "We believe the things we create should do the same.",
        ]}
        cta="What we believe"
        href="#believe"
        rows={beliefSpecs}
      />

      <Showcase
        id="believe"
        titleId="believe-title"
        image="/visuals/aba-board.webp"
        sources={{ avif: "/visuals/aba-board.avif", webp: "/visuals/aba-board.webp" }}
        video={{ webm: "/visuals/aba-board.webm", mp4: "/visuals/aba-board.mp4" }}
        tone="#070707"
        name="Beliefs"
        eyebrow="What we believe"
        title="Inspired by the work of making, Aba researches and builds technologies that learn, adapt, and evolve alongside the people and places they serve."
        body={[
          "We believe technology should do more than solve problems or perform tasks. It should create new possibilities, multiply human ingenuity, and enable people and the world around them to flourish.",
        ]}
        cta="Our principle"
        href="#principle"
        rows={believeSpecs}
      />

      <Showcase
        id="principle"
        titleId="principle-title"
        image="/visuals/aba-steel.webp"
        sources={{ avif: "/visuals/aba-steel.avif", webp: "/visuals/aba-steel.webp" }}
        video={{ webm: "/visuals/aba-steel.webm", mp4: "/visuals/aba-steel.mp4" }}
        tone="#070707"
        name="Principle"
        eyebrow="Our principle"
        title="What we create should make more possible than what existed before it."
        body={["This guides our research, our products, our engineering decisions, and what we choose not to build."]}
        cta="Contact"
        href="#contact"
        rows={principleSpecs}
      />

      <section className="contact-band" id="contact" aria-labelledby="contact-title">
        <div className="contact-band__intro">
          <Eyebrow>Contact</Eyebrow>
          <Rise as="h2" id="contact-title" className="contact-band__title" text="Write to Aba." />
        </div>
        <div className="rule-ticks" aria-hidden="true">
          <span /><span />
        </div>
        <div className="contact-band__form">
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
