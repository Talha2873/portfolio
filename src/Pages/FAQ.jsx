import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { FAQS } from "../data/faq";

function FaqItem({ faq, open, onToggle }) {
  return (
    <div className="border-b border-line py-5">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={`${faq.id}-panel`}
        className="flex w-full items-center justify-between gap-4 text-left"
      >
        <span className="font-display text-base font-medium text-ink sm:text-lg">{faq.question}</span>
        <Plus
          className={`h-4 w-4 shrink-0 text-accent transition-transform duration-300 ${open ? "rotate-45" : ""}`}
          aria-hidden="true"
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${faq.id}-panel`}
            role="region"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pt-3 text-sm leading-relaxed text-ink-muted">{faq.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQ() {
  const [openId, setOpenId] = useState(FAQS[0]?.id ?? null);

  return (
    <section id="faq" className="section-pad">
      <div className="container-page max-w-3xl">
        <SectionHeading eyebrow="GET /faq" title="Frequently asked" />

        <Reveal delay={0.05} className="mt-10">
          {FAQS.map((faq) => (
            <FaqItem
              key={faq.id}
              faq={faq}
              open={openId === faq.id}
              onToggle={() => setOpenId((cur) => (cur === faq.id ? null : faq.id))}
            />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
