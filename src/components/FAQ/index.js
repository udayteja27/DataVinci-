import React, { useState } from "react";
import "./index.css";

export default function FAQ() {
  const [open, setOpen] = useState(null);

  const faqs = [
    {
      q: "What is UMF in Manuka Honey?",
      a: "UMF (Unique Manuka Factor) is a grading system to measure the antibacterial strength of Manuka honey."
    },
    {
      q: "How should I store Manuka Honey?",
      a: "Store at room temperature, away from direct sunlight. No refrigeration needed."
    },
    {
      q: "Is Manuka Honey suitable for children?",
      a: "Manuka honey should not be given to infants under 12 months, but is safe for older children and adults."
    }
  ];

  return (
    <section className="faq">
      <h2>Frequently Asked Questions</h2>
      {faqs.map((item, i) => (
        <div key={i} className="faq-item">
          <div className="faq-question" onClick={() => setOpen(open === i ? null : i)}>
            <span>{item.q}</span>
            <span>{open === i ? "-" : "+"}</span>
          </div>
          {open === i && <div className="faq-answer">{item.a}</div>}
        </div>
      ))}
    </section>
  );
}