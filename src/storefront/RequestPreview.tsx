"use client";

import { useEffect, useRef, useState } from "react";
import { services, priceLabel, tiers, type Slug, type Tier } from "./catalogue";
import { Icon } from "./Icons";
import styles from "./storefront.module.css";

const examples: Record<Slug, [string, string]> = {
  automation: ["We retype sample orders every day.", "Add one spreadsheet row when a new sample order arrives."],
  analytics: ["Monthly sales are hard to compare.", "Show totals by month from one cleaned sample CSV."],
  web: ["Our sample menu is hard to read on phones.", "Build one responsive menu page from supplied copy."],
  engineering: ["The sample export uses a different date format.", "Convert dates as one file loads into a table."],
  ai: ["Our sample reports need a topic label.", "Prototype topic suggestions for a human reviewer."],
  software: ["Our test tool only shows a list on screen.", "Add a CSV export for the filtered results."],
};

type Props = { initial: Slug; tier: Tier; onDismiss: () => void };

export default function RequestPreview({ initial, tier, onDismiss }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [serviceId, setServiceId] = useState(initial);
  const [level, setLevel] = useState(tier);
  const [problem, setProblem] = useState("");
  const [deliverable, setDeliverable] = useState("");
  const [budget, setBudget] = useState("Undecided");
  const [timeline, setTimeline] = useState("Flexible");
  const [review, setReview] = useState(false);
  const service = services.find((item) => item.slug === serviceId)!;
  const price = priceLabel(service, level);

  useEffect(() => {
    const box = dialog.current;
    if (box && !box.open) box.showModal();
  }, []);

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    dialog.current?.scrollTo(0, 0);
  }, [review]);

  function preview() {
    const fields = dialog.current?.querySelectorAll("textarea");
    for (const field of Array.from(fields ?? [])) {
      field.setCustomValidity(field.value.trim() ? "" : "Please add a fictional example.");
      if (!field.reportValidity()) return;
    }
    setReview(true);
  }

  function fillExample() {
    const [issue, output] = examples[serviceId];
    setProblem(issue);
    setDeliverable(output);
  }

  return (
    <dialog ref={dialog} className={styles.dialog} aria-labelledby="draft-title"
      aria-describedby="privacy" onClose={onDismiss}>
      <div className="flex items-center justify-between">
        <span className={styles.eyebrow}>Local preview · {review ? "2" : "1"} of 2</span>
        <button className={styles.close} type="button" aria-label="Discard and close"
          onClick={() => dialog.current?.close()}><Icon name="close"/></button>
      </div>
      <h2 id="draft-title" tabIndex={-1} ref={heading}>{review ? "Review your request" : "Request a quote"}</h2>
      <p id="privacy">Use fictional details only. Nothing is sent or saved. Closing clears the draft.</p>

      {review ? (
        <>
          <dl className={styles.summary}>
            {[
              ["Service", service.title], ["Package", level + " · " + price + " (CAD, pre-tax)"],
              ["Problem", problem.trim()], ["Deliverable", deliverable.trim()],
              ["Budget (CAD)", budget], ["Timeline", timeline],
            ].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
          <p className={styles.scope}>Preview only. Submission is unavailable. A final quote requires scope review.</p>
          <div className={styles.dialogActions}>
            <button className={styles.textLink} type="button" onClick={() => setReview(false)}>Edit draft</button>
            <button className={styles.primary} type="button" onClick={() => dialog.current?.close()}>Discard draft</button>
          </div>
        </>
      ) : (
        <>
          <div className={styles.pair}>
            <label>Service
              <select value={serviceId} onChange={(e) => setServiceId(e.target.value as Slug)}>
                {services.map((item) => <option key={item.slug} value={item.slug}>{item.title}</option>)}
              </select>
            </label>
            <label>Package
              <select value={level} onChange={(e) => setLevel(e.target.value as Tier)}>
                {tiers.map((name) => <option key={name}>{name}</option>)}
              </select>
            </label>
          </div>
          <p className={styles.scope} aria-live="polite">
            <strong>{price} · CAD before tax</strong>
            {level === "Starter" ? service.starterScope :
              "Requires a written scope, acceptance criteria and a time estimate."}
          </p>
          <label>What problem needs solving?
            <textarea rows={2} required maxLength={500} autoComplete="off" spellCheck={false}
              placeholder="Describe a fictional workflow…" value={problem} onChange={(e) => setProblem(e.target.value)}/>
          </label>
          <label>What should be delivered?
            <textarea rows={2} required maxLength={500} autoComplete="off" spellCheck={false}
              placeholder="Describe a specific outcome…" value={deliverable} onChange={(e) => setDeliverable(e.target.value)}/>
          </label>
          <div className={styles.pair}>
            <label>Budget (CAD)
              <select value={budget} onChange={(e) => setBudget(e.target.value)}>
                {["Undecided", "Under $200", "$200–499", "$500–999", "$1,000–1,999", "$2,000+"].map((item) =>
                  <option key={item}>{item}</option>)}
              </select>
            </label>
            <label>Timeline
              <select value={timeline} onChange={(e) => setTimeline(e.target.value)}>
                {["Flexible", "Within 2 weeks", "2–4 weeks", "1–3 months", "Over 3 months"].map((item) =>
                  <option key={item}>{item}</option>)}
              </select>
            </label>
          </div>
          <div className={styles.dialogActions}>
            <button type="button" className={styles.textLink} onClick={fillExample}>Use sample text</button>
            <button type="button" className={styles.primary} onClick={preview}>Review request <Icon name="next" size={17}/></button>
          </div>
        </>
      )}
    </dialog>
  );
}
