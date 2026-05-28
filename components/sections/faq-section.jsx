"use client";

import { useState } from "react";
import { FAQ_ITEMS } from "../../data/site-content";
import { Container } from "../ui/container";
import { SectionHeader } from "../ui/section-header";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section-pad">
      <Container>
        <SectionHeader
          label="FAQ"
          title="Questions"
          highlight="and answers"
          description="Everything you need to know before we start building together."
          centered
        />

        <div className="faq-list">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <article key={item.question} className={isOpen ? "faq-item open" : "faq-item"}>
                <button
                  type="button"
                  className="faq-trigger"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                >
                  <span>{item.question}</span>
                  <span className="faq-indicator">{isOpen ? "-" : "+"}</span>
                </button>
                {isOpen ? <p className="faq-answer">{item.answer}</p> : null}
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
