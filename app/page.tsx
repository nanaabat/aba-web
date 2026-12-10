import { ContactForm } from "./contact-form";
import { Instrument, Scope, WireCube } from "./instrument";
import { Stamp } from "./stamp";

export default function Home() {
  return (
    <main id="main" className="aba-home">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__text">
          <Stamp place="hero" />
          <p className="eyebrow">Our founding belief</p>
          <h1 id="hero-title" className="hero__title">Creation should enable more creation.</h1>
          <div className="ticks" aria-hidden="true" />
          <a className="panel__cue" href="#belief">Continue <span aria-hidden="true">↓</span></a>
        </div>
        <div className="panel panel--hero">
          <Instrument />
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
        <div className="mission__card">
          <div className="mission__inner">
            <p className="eyebrow"><span className="index index--inline">02</span> Our mission</p>
            <h2 className="mission__text" id="mission-title">To build intelligent systems that expand the possibilities of creation.</h2>
          </div>
          <div className="mission__rule" aria-hidden="true"><Scope tone="plot" /></div>
        </div>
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
      </section>

      <section className="closing" id="principle" aria-labelledby="principle-title">
        <div className="panel panel--closing">
          <WireCube />
          <div className="panel__content panel__content--closing">
            <p className="eyebrow eyebrow--light"><span className="index index--inline">04</span> Our principle</p>
            <h2 id="principle-title" className="display display--closing">What we create should make more possible than what existed before it.</h2>
            <p className="closing__sub">This guides our research, our products, our engineering decisions, and what we choose not to build.</p>
          </div>
          <div className="panel__screen" aria-hidden="true">
            <Scope tone="crt" />
            <span className="panel__screen-tag">Trace</span>
          </div>
        </div>
      </section>

      <section className="block block--contact" id="contact" aria-labelledby="contact-title">
        <div className="grid">
          <div className="grid__label"><p className="index">05</p><p className="eyebrow">Contact</p></div>
          <div className="grid__body">
            <h2 id="contact-title" className="statement statement--sm">Write to Aba.</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
