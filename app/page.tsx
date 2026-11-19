import Link from "next/link";
import { DoudShowcase } from "./doud-showcase";
import { LearnMoreRail } from "./learn-more-rail";

const products = [
  {
    name: "OOO",
    category: "Computational memory",
    description: "Persistent, verifiable memory for everything you create, across software tools, AI tools, and autonomous agents.",
    url: "https://ooobrain.com",
  },
  {
    name: "Doud",
    category: "Agentic computer",
    description: "A making buddy that works with the tools you already use to design and build physical things.",
    url: "https://wedoudin.com",
  },
  {
    name: "Esi",
    category: "Physical creation",
    description: "A connected environment for the work, collaboration, and history of physical creation.",
    url: "https://tryesi.com",
  },
];

const learnLinks = [
  {
    href: "/work#ooo",
    artwork: "research",
    category: "Infrastructure",
    title: "The OOO Engine",
    description: "Our foundational memory infrastructure for tracking cross-tool design intent.",
  },
  {
    href: "/work#doud",
    artwork: "camera",
    category: "Product",
    title: "Doud",
    description: "Version control and spatial intelligence embedded directly into CAD workflows.",
  },
  {
    href: "/about",
    artwork: "careers",
    category: "Our commitment",
    title: "Human-first creation",
    description: "Our commitment to keeping human judgment at the center of physical design.",
  },
  {
    href: "/research",
    artwork: "company",
    category: "Design",
    title: "Core views on design",
    description: "Why we believe physical AI must amplify human craft, and how we build for it.",
  },
  {
    href: "/research#physical-computing",
    artwork: "physical",
    category: "Research",
    title: "Physical computing",
    description: "Exploring how sensing, intelligence, and hardware come together in the built world.",
  },
  {
    href: "/research#intelligent-interfaces",
    artwork: "interfaces",
    category: "Research",
    title: "Intelligent interfaces",
    description: "Designing interfaces that adapt to the work people are doing.",
  },
  {
    href: "/careers",
    artwork: "build-with-us",
    category: "Careers",
    title: "Build with us",
    description: "Explore careers across research, design, and engineering at Aba.",
  },
];

export default function Home() {
  return (
    <main className="aba-home">
      <section className="aba-opening">
        <h1>
          <strong>Physical AI research and products that bring imagination into the physical world.</strong>{" "}
          <span>AI will transform how we build and shape the world around us. Aba is a company dedicated to putting the power of physical creation into human hands.</span>
        </h1>
      </section>

      <DoudShowcase />

      <section className="home-products" aria-labelledby="home-products-heading">
        <h2 className="home-sr-only" id="home-products-heading">Aba technologies</h2>
        <div className="home-product-grid">
          {products.map((product) => (
            <article className="home-product-card" key={product.name}>
              <p className="home-card-category">{product.name}</p>
              <h3>{product.category}</h3>
              <p className="home-product-description">{product.description}</p>
              <div className="home-product-links">
                <Link href={`/work#${product.name.toLowerCase()}`}>
                  Overview<span className="home-sr-only"> of {product.name}</span>
                </Link>
                <a href={product.url}>Visit {product.name}</a>
              </div>
            </article>
          ))}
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
    </main>
  );
}
