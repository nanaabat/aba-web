import Link from "next/link";
import { ContactForm } from "./contact-form";
import { DoudShowcase } from "./doud-showcase";
import { GrowthCanvas } from "./growth-canvas";
import { LearnMoreRail } from "./learn-more-rail";
import { products } from "./products";

const learnLinks = [
  { href: "/work#ooo", artwork: "research", category: "Infrastructure", title: "The OOO Engine", description: "Our foundational memory infrastructure for tracking cross-tool design intent." },
  { href: "/work#doud", artwork: "camera", category: "Product", title: "Doud", description: "Version control and spatial intelligence embedded directly into CAD workflows." },
  { href: "/about", artwork: "careers", category: "Our commitment", title: "Human-first creation", description: "Our commitment to keeping human judgment at the center of physical design." },
  { href: "/research", artwork: "company", category: "Design", title: "Core views on design", description: "Why we believe physical AI must amplify human craft, and how we build for it." },
  { href: "/research#physical-computing", artwork: "physical", category: "Research", title: "Physical computing", description: "Exploring how sensing, intelligence, and hardware come together in the built world." },
  { href: "/research#intelligent-interfaces", artwork: "interfaces", category: "Research", title: "Intelligent interfaces", description: "Designing interfaces that adapt to the work people are doing." },
  { href: "/careers", artwork: "build-with-us", category: "Careers", title: "Build with us", description: "Explore careers across research, design, and engineering at Aba." },
];

export default function Home() {
  return (
    <main id="main" className="aba-home">
      {/* Founding belief: the central visual statement */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="panel panel--hero">
          <GrowthCanvas name="hero" />
          <div className="panel__content">
            <p className="eyebrow eyebrow--light">Our founding belief</p>
            <h1 id="hero-title" className="display">A good creation should enable other creations.</h1>
          </div>
          <a className="panel__cue" href="#belief">Continue <span aria-hidden="true">↓</span></a>
        </div>
      </section>

      <section className="block" id="belief" aria-labelledby="belief-title">
        <div className="grid">
          <div className="grid__label"><p className="index">01</p><p className="eyebrow">Founding belief</p></div>
          <div className="grid__body">
            <h2 id="belief-title" className="statement">Creation is not an endpoint. It is a beginning.</h2>
            <div className="prose">
              <p>The natural world gives rise to systems that grow, adapt, sustain life, and make other things possible. A tree becomes shelter, material, nourishment, and an environment for new life. Living things learn, evolve, and create conditions for what comes next.</p>
              <p className="prose__strong">We believe the things we create should do the same.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mission" id="mission" aria-labelledby="mission-title">
        <div className="mission__inner">
          <p className="eyebrow"><span className="index index--inline">02</span> Our mission</p>
          <h2 className="mission__text" id="mission-title">To build intelligent systems that expand the possibilities of creation.</h2>
        </div>
        <div className="mission__rule" aria-hidden="true"><GrowthCanvas name="line" className="growth growth--line" /></div>
      </section>

      <section className="block" id="believe" aria-labelledby="believe-title">
        <div className="grid">
          <div className="grid__label"><p className="index">03</p><p className="eyebrow" id="believe-title">What we believe</p></div>
          <div className="grid__body">
            <p className="lede">Inspired by the principles of the natural world, Aba researches and builds technologies that learn, adapt, and evolve alongside the people and environments they serve.</p>
            <div className="prose prose--narrow">
              <p>We believe technology should do more than solve problems or perform tasks. It should create new possibilities, multiply human ingenuity, and enable people and the world around them to flourish.</p>
            </div>
          </div>
        </div>
        <ol className="stages" aria-label="Learn, adapt, evolve">
          {["Learn", "Adapt", "Evolve"].map((t, i) => (
            <li className="stage" key={t}>
              <GrowthCanvas name="stage" stage={i + 1} className="growth growth--stage" />
              <p className="stage__k">{["i.", "ii.", "iii."][i]}</p>
              <p className="stage__t">{t}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="block block--work" id="work" aria-labelledby="work-title">
        <div className="grid">
          <div className="grid__label"><p className="index">04</p><p className="eyebrow">Our work</p></div>
          <div className="grid__body">
            <h2 id="work-title" className="opening">
              <strong>Physical AI research and products that bring imagination into the physical world.</strong>{" "}
              <span>AI will transform how we build and shape the world around us. Aba is a company dedicated to putting the power of physical creation into human hands.</span>
            </h2>
          </div>
        </div>

        <div className="showcase-wrap"><DoudShowcase /></div>

        <div className="cards">
          {products.map((p) => (
            <article className="card" id={`card-${p.slug}`} key={p.name}>
              <p className="card__k">{p.category}</p>
              <h3 className="card__name">{p.name}</h3>
              <p className="card__desc">{p.description}</p>
              <div className="card__links">
                <Link href={`/work#${p.slug}`}>Overview<span className="sr-only"> of {p.name}</span></Link>
                <a className="card__visit" href={p.url} target="_blank" rel="noopener noreferrer">Visit {p.name} <span aria-hidden="true">↗</span></a>
              </div>
            </article>
          ))}
          <article className="card card--open">
            <p className="card__k">Next</p>
            <h3 className="card__name">What follows</h3>
            <p className="card__desc">Every future system we build begins from the same belief, and is held to the same principle.</p>
          </article>
        </div>
      </section>

      <LearnMoreRail>
        {learnLinks.map((link) => (
          <li key={link.href}>
            <Link className="home-learn-tile" href={link.href}>
              <span className="home-card-category">{link.category}</span>
              <div className={`home-learn-art home-learn-art--${link.artwork}`} aria-hidden="true" />
              <h3>{link.title}</h3>
              <p>{link.description}</p>
            </Link>
          </li>
        ))}
      </LearnMoreRail>

      <section className="closing" id="principle" aria-labelledby="principle-title">
        <div className="panel panel--closing">
          <GrowthCanvas name="closing" />
          <div className="panel__content panel__content--closing">
            <p className="eyebrow eyebrow--light"><span className="index index--inline">05</span> Our principle</p>
            <h2 id="principle-title" className="display display--closing">What we create should make more possible than what existed before it.</h2>
            <p className="closing__sub">This guides our research, our products, our engineering decisions, and what we choose not to build.</p>
          </div>
        </div>
      </section>

      <section className="block block--contact" id="contact" aria-labelledby="contact-title">
        <div className="grid">
          <div className="grid__label"><p className="index">06</p><p className="eyebrow">Contact</p></div>
          <div className="grid__body">
            <h2 id="contact-title" className="statement statement--sm">Write to Aba.</h2>
            <p className="contact-intro">Tell us what you are making, researching, or imagining.</p>
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
