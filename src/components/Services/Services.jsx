import React, { useRef, useState } from "react";
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m as M } from "framer-motion";
import { SERVICES } from "../../data/services";
import useMediaQuery from "../../lib/useMediaQuery";
import Reveal from "../ui/Reveal";
import Illustration from "./Illustration";
import ServiceItem from "./ServiceItem";

const EASE = [0.22, 1, 0.36, 1];

export default function Services() {
  const [open, setOpen] = useState(0); // Index of the open service, or null.
  const [shown, setShown] = useState(0); // The drawing stays when all are closed.
  const listRef = useRef(null);
  // Phones show the drawing inside the open item instead of beside the list.
  const beside = useMediaQuery("(min-width: 768px)");

  const toggle = (index) => {
    setOpen(open === index ? null : index);
    setShown(index);
  };

  const onKeyDown = (event, index) => {
    const last = SERVICES.length - 1;
    const target = {
      ArrowDown: index === last ? 0 : index + 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    listRef.current.querySelectorAll("h3 > button")[target].focus();
  };

  return (
    <section id="services" className="pb-20 pt-20 lg:pb-28 lg:pt-28">
      <div className="wrap">
        <Reveal className="text-center">
          <h2 className="h-section">
            My <span className="text-accent">Services</span>
          </h2>
        </Reveal>

        <Reveal className="mt-10 grid items-center gap-8 md:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] lg:mt-14 lg:gap-16">
          <ul ref={listRef}>
            {SERVICES.map((service, i) => (
              <ServiceItem
                key={service.scene}
                service={service}
                number={`0${i + 1}`}
                open={open === i}
                inline={!beside}
                onToggle={() => toggle(i)}
                onKeyDown={(event) => onKeyDown(event, i)}
              />
            ))}
          </ul>

          {beside && (
            <div className="relative h-[26rem] overflow-hidden rounded-3xl bg-alt lg:h-[27rem]">
              <LazyMotion features={domAnimation} strict>
                <MotionConfig reducedMotion="user" transition={{ duration: 0.45, ease: EASE }}>
                  <AnimatePresence initial={false}>
                    <M.div
                      key={SERVICES[shown].scene}
                      className="absolute inset-0"
                      initial={{ opacity: 0, y: 28, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -20, scale: 0.98, transition: { duration: 0.25 } }}
                    >
                      <Illustration scene={SERVICES[shown].scene} className="h-full" />
                    </M.div>
                  </AnimatePresence>
                </MotionConfig>
              </LazyMotion>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
