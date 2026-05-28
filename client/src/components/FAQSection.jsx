import { useEffect, useRef, useState } from "react";
import { Plus } from "lucide-react";
import Faq from "../assets/FAQ.jpg";

const faqs = [
  {
    q: "What services does CloudRion provide?",
    a: "CloudRion offers end-to-end technology solutions including web development, mobile applications, SaaS product development, cloud engineering, UI/UX design, API development, digital marketing, and ongoing software maintenance services.",
  },
  {
    q: "What industries do you work with?",
    a: "We work with startups and enterprises across industries such as fintech, ecommerce, healthcare, logistics, education, and SaaS platforms.",
  },
  {
    q: "Do you provide custom software development?",
    a: "Yes. We specialize in fully customized software solutions designed around your business requirements, scalability goals, and future growth plans.",
  },
  {
    q: "Can you develop SaaS products?",
    a: "Absolutely. We help businesses build secure, scalable, and subscription-ready SaaS platforms from idea to launch.",
  },
  {
    q: "Do you offer cloud solutions?",
    a: "Yes. We provide cloud deployment, migration, DevOps automation, server management, and scalable infrastructure solutions.",
  },
  {
    q: "Do you provide support after launch?",
    a: "Yes. We offer ongoing maintenance, performance optimization, updates, and technical support after project delivery.",
  },
];

function useScrollReveal() {
  const ref = useRef(null);
  const [hasIntersected, setHasIntersected] = useState(false);

  useEffect(() => {
    const node = ref.current;

    if (!node || hasIntersected) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasIntersected(true);
          observer.unobserve(entry.target);
        }
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.16,
      }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [hasIntersected]);

  return [ref, hasIntersected];
}

const FAQSection = () => {
  const [active, setActive] = useState(0);
  const [listRef, listVisible] = useScrollReveal();

  return (
    <section className="bg-gradient-to-b from-white to-orange-50 py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-6 lg:grid-cols-12 lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-orange-500">
            Common Inquiries
          </p>
          <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 md:text-6xl">
            Got Questions? We've Answers
          </h2>
          <p className="mt-6 max-w-md text-base leading-8 text-slate-600">
            Find quick answers about our services, industries, development
            process, cloud delivery, and support.
          </p>

          <div className="group mt-10 overflow-hidden rounded-3xl border border-white bg-white shadow-[0_24px_70px_rgba(15,23,42,0.08)]">
            <img
              src={Faq}
              alt="FAQ support illustration"
              className="h-72 w-full object-cover transition-transform duration-[750ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
            />
          </div>
        </div>

        <div ref={listRef} className="lg:col-span-7">
          {faqs.map((item, index) => {
            const isOpen = active === index;
            const delayClass =
              index === 0
                ? "delay-75"
                : index === 1
                  ? "delay-150"
                  : index === 2
                    ? "delay-[225ms]"
                    : index === 3
                      ? "delay-300"
                      : "delay-[375ms]";

            return (
              <div
                key={item.q}
                data-open={isOpen}
                data-visible={listVisible}
                className={`group rounded-none border-b border-slate-100 bg-transparent py-6 opacity-0 translate-y-8 transition-all duration-500 ease-out data-[visible=true]:translate-y-0 data-[visible=true]:opacity-100 ${delayClass}`}
              >
                <button
                  type="button"
                  onClick={() => setActive(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-6 text-left"
                >
                  <span className="text-lg font-semibold tracking-tight text-slate-900 transition-colors duration-300 group-hover:text-orange-500 group-data-[open=true]:text-orange-500 md:text-xl">
                    {item.q}
                  </span>

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-100 bg-white text-orange-500 transition-colors duration-300 group-hover:border-orange-500/30 group-data-[open=true]:border-orange-500/30">
                    <Plus
                      size={18}
                      data-open={isOpen}
                      className="transform transition-transform duration-300 data-[open=true]:rotate-45"
                    />
                  </span>
                </button>

                <div
                  data-open={isOpen}
                  className="grid grid-rows-[0fr] transition-all duration-300 ease-in-out data-[open=true]:grid-rows-[1fr]"
                >
                  <div className="overflow-hidden">
                    <div className="mt-5 border-l-2 border-orange-500 pl-5">
                      <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
