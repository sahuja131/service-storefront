"use client";

import { useState } from "react";
import { priceLabel, services, tiers, type Slug, type Tier } from "./catalogue";
import { Mark, Icon } from "./Icons";
import RequestPreview from "./RequestPreview";
import styles from "./storefront.module.css";

const steps = [
  ["Choose a service", "Compare the starting prices. Select a service to see what the package covers."],
  ["Describe the project", "Outline the problem, what you need delivered, your budget and your timing."],
  ["Review the brief", "Check the details together. A final price would require an agreed scope and a written quote."],
];

export default function Storefront({ children }: { children: React.ReactNode }) {
  const [tier, setTier] = useState<Tier>("Starter");
  const [selection, setSelection] = useState<Slug | null>(null);

  return (
    <div className={styles.site} id="top">
      <a className={styles.skip} href="#services">Skip to services</a>
      <header className={styles.wrap}>
        <nav className="flex items-center justify-between" aria-label="Main">
          <a href="#top" className={styles.wordmark}><Mark/>Technical Services</a>
          <div className="flex items-center gap-8">
            <a className={styles.navLink} href="#services">Services</a>
            <a className={styles.navLink} href="#process">How it works</a>
            <button type="button" className={styles.primary} aria-haspopup="dialog"
              onClick={() => setSelection("automation")}>
              Request a quote <Icon name="upRight" size={17}/>
            </button>
          </div>
        </nav>
      </header>
      <main>
        <section className={styles.hero}>
          <div className={styles.wrap}>
            <div className={styles.intro}>
              <p className={styles.eyebrow}>Software &amp; data services</p>
              <h1>Practical software<br/><span>for small teams.</span></h1>
              <p className={styles.lead}>
                Automate repetitive work, make sense of your data or build a tool that fits the way you work.
              </p>
              <div className={styles.actions}>
                <a className={styles.primary} href="#services">Explore services <Icon name="down" size={18}/></a>
                <a className={styles.textLink} href="#process">How it works <Icon name="next" size={17}/></a>
              </div>
            </div>
            <div className={styles.art}>{children}</div>
          </div>
        </section>

        <section id="services" className={styles.wrap} aria-labelledby="catalogue-heading">
          <div className={styles.bar}>
            <div>
              <h2 id="catalogue-heading">Service catalogue</h2>
              <p>Fictional demo prices in CAD, before tax.</p>
            </div>
            <div className={styles.tiers} role="group" aria-label="Compare packages">
              {tiers.map((name) => (
                <button type="button" key={name} aria-pressed={tier === name}
                  onClick={() => setTier(name)}>{name}</button>
              ))}
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <button className={styles.card} key={service.slug} type="button" aria-haspopup="dialog"
                onClick={() => setSelection(service.slug)}>
                <span className="flex items-center justify-between">
                  <span className={styles.symbol}><Icon name={service.slug} size={25}/></span>
                  <Icon name="upRight" size={19}/>
                </span>
                <strong>{service.title}</strong>
                <span className={styles.description}>{service.description}</span>
                <span className={styles.price}>{priceLabel(service, tier)}</span>
              </button>
            ))}
          </div>
          <p className={styles.note}>Choose a service to preview a quote request. This local demo uses fictional examples only.</p>
        </section>

        <section id="process" className={styles.process} aria-labelledby="how-heading">
          <div className={styles.wrap}>
            <h2 id="how-heading">How it works</h2>
            <ol className="grid gap-8 md:grid-cols-3">
              {steps.map(([title, body], index) => (
                <li key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{body}</p></li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <footer className={styles.wrap}>
        <span>Local preview · No requests are sent or saved.</span>
        <a href="#top">Back to top ↑</a>
      </footer>
      {selection && <RequestPreview initial={selection} tier={tier} onDismiss={() => setSelection(null)}/>}
    </div>
  );
}
