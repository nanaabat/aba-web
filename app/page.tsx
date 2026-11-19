import Link from "next/link";
import { DoudShowcase } from "./doud-showcase";

const products = [
  {
    name: "Doud",
    category: "Agentic computer",
    description: "A making buddy that works with the tools you already use to design and build physical things.",
    url: "https://wedoudin.com",
  },
  {
    name: "OOO",
    category: "Computational memory",
    description: "Persistent, verifiable memory for everything you create, across software tools, AI tools, and autonomous agents.",
    url: "https://ooobrain.com",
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
    href: "/research",
    artwork: "research",
    category: "Research",
    title: "Research at Aba",
    description: "Exploring intelligence, memory, interfaces, and the physical world.",
  },
  {
    href: "/about",
    artwork: "company",
    category: "Company",
    title: "About Aba",
    description: "Our work, our curiosity, and why we build.",
  },
  {
    href: "/careers",
    artwork: "careers",
    category: "Careers",
    title: "Build with us",
    description: "Come work across the boundaries of computing, design, and engineering.",
  },
  {
    href: "/work",
    artwork: "products",
    category: "Products",
    title: "Our work",
    description: "Meet the products and systems that help bring ideas into the physical world.",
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
        <h2 className="home-section-heading" id="home-products-heading">Products</h2>
        <div className="home-product-grid">
          {products.map((product) => (
            <article className="home-product-card" key={product.name}>
              <p className="home-card-category">{product.category}</p>
              <h3>{product.name}</h3>
              <p className="home-product-description">{product.description}</p>
              <div className="home-product-links">
                <Link href={`/work#${product.name.toLowerCase()}`}>
                  Product overview<span className="home-sr-only"> for {product.name}</span>
                </Link>
                <a href={product.url}>Visit {product.name}</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="home-learn" aria-labelledby="learn-more-heading">
        <h2 className="home-section-heading" id="learn-more-heading">Learn more</h2>
        <ul className="home-learn-grid">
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
        </ul>
      </section>
    </main>
  );
}
