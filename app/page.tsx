import Link from "next/link";

const products = [
  {
    name: "OOO",
    category: "Computational memory",
    title: "Memory for making.",
    description: "Persistent, verifiable memory for everything you create, across software tools, AI tools, and autonomous agents.",
    url: "https://ooobrain.com",
  },
  {
    name: "Esi",
    category: "Physical creation",
    title: "Creation, connected.",
    description: "A connected environment for the work, collaboration, and history of physical creation.",
    url: "https://tryesi.com",
  },
];

const learnLinks = [
  {
    href: "/research",
    artwork: "research",
    title: "Research at Aba",
    description: "Exploring intelligence, memory, interfaces, and the physical world.",
  },
  {
    href: "/about",
    artwork: "company",
    title: "About Aba",
    description: "Our work, our curiosity, and why we build.",
  },
  {
    href: "/careers",
    artwork: "careers",
    title: "Build with us",
    description: "Come work across the boundaries of computing, design, and engineering.",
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

      <section className="aba-showcase">
        <div className="aba-showcase-visual">
          <div className="aba-horizon-visual" aria-hidden="true" />
          <div className="aba-showcase-copy">
            <span className="aba-showcase-label">INTRODUCING DOUD</span>
            <h2>Imagine it.<br />Make it with Doud.</h2>
            <p>Your making buddy for the physical world. An agentic computer and adaptive interface that helps you bring ideas to life.</p>
            <div className="aba-showcase-actions">
              <Link href="/work">Read more</Link>
              <a href="https://wedoudin.com">Try Doud</a>
            </div>
          </div>
        </div>
      </section>

      <section className="feature-stack home-products" aria-labelledby="home-products-heading">
        <h2 className="home-section-heading" id="home-products-heading">More products</h2>
        <div className="home-product-grid">
          {products.map((product) => (
            <article className="feature-card" key={product.name}>
              <div className="feature-content">
                <p className="home-product-category">{product.name} · {product.category}</p>
                <h3>{product.title}</h3>
                <p>{product.description}</p>
                <a className="feature-button" href={product.url} target="_blank" rel="noopener noreferrer">
                  Explore {product.name}
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="learn-more" aria-labelledby="learn-more-heading">
        <h2 className="home-section-heading" id="learn-more-heading">Learn more</h2>
        <div className="home-learn-grid">
          {learnLinks.map((link) => (
            <Link className="learn-tile" href={link.href} key={link.href}>
              <div className={`tile-art tile-${link.artwork}`} aria-hidden="true">
                {link.artwork === "research" && (
                  <>
                    <div className="tile-circle" />
                    <div className="tile-circle small" />
                  </>
                )}
                {link.artwork === "company" && <span className="aba-wordmark" />}
                {link.artwork === "careers" && <span>Make what’s next.</span>}
              </div>
              <h3>{link.title}</h3>
              <p>{link.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
