import { useEffect, useRef, useState } from "react";
import {
  Building2,
  Check,
  Clock,
  Globe,
  Mail,
  Phone,
  Plus,
} from "lucide-react";
import Faq from "../assets/FAQ.jpg";
import contactHeroImg from "../assets/Contact.jpg";


const contactFields = [
  { label: "First Name *", required: true },
  { label: "Last Name" },
  { label: "Organization" },
  { label: "Subject" },
  { label: "Email *", required: true, type: "email" },
  { label: "Phone Number" },
  { label: "City" },
];

const contactCards = [
  {
    icon: Phone,
    label: "Call Us",
    value: "7358755442 | 8072372485",
  },
  {
    icon: Mail,
    label: "Email Us",
    value: "export@floqpumps.com",
  },
  {
    icon: Clock,
    label: "Support Hours",
    value: "24/7 Customer Support",
  },
];

const companyFeatures = [
  "Reliable & Accessible",
  "2-Year Warranty",
  "24/7 Technical Support",
];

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

const revealBase =
  "opacity-0 translate-y-8 pointer-events-none data-[visible=true]:opacity-100 data-[visible=true]:translate-y-0 data-[visible=true]:pointer-events-auto";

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

const Contact = () => {
  const [contactRef, contactVisible] = useScrollReveal();
  const [faqRef, faqVisible] = useScrollReveal();
  const [activeFaq, setActiveFaq] = useState(0);

  return (
    <main className="min-h-screen bg-[#f5f7fa] text-slate-950">
      {/* Premium edge-to-edge header banner */}
      <section
        className="relative w-full h-[420px] md:h-[480px] flex items-center overflow-hidden mb-20"
        style={{ backgroundImage: `url(${contactHeroImg})` }}
      >
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat w-full h-full" />
        <div className="absolute inset-0 bg-slate-950/45 backdrop-blur-[1px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full text-left">
          <p className="text-orange-400 font-mono text-xs tracking-[0.3em] font-bold mb-4 block uppercase">
            CONNECT WITH US
          </p>
          <h1 className="text-white text-5xl md:text-7xl font-bold leading-tight max-w-4xl">
            Get in Touch
          </h1>
          <p className="text-white/80 max-w-2xl mt-6 text-base md:text-lg leading-relaxed">
            Have questions or need assistance? Our team is here to help you
            with the best solutions for your business needs.
          </p>
        </div>
      </section>


      <section className="mx-auto max-w-7xl px-6 py-20">
        <div
          ref={contactRef}
          className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12"
        >
          <div
            data-visible={contactVisible}
            className={`lg:col-span-7 ${revealBase} transition-all duration-700 ease-out`}
          >
            <p className="text-xs font-bold uppercase tracking-[0.32em] text-[#ff5e14]">
              Get in Touch
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#0B132B] md:text-5xl">
              Tell us what you want to build.
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-500">
              Fill out the form and our team will get back with the right next
              step, whether you need a new product, cloud system, or long-term
              technical partner.
            </p>

            <form
              className="mt-10 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2"
              onSubmit={(event) => event.preventDefault()}
            >
              {contactFields.map((field) => (
                <label
                  key={field.label}
                  className="group flex flex-col gap-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-400 transition-colors duration-300 focus-within:text-[#ff5e14]"
                >
                  {field.label}
                  <input
                    type={field.type ?? "text"}
                    required={field.required}
                    className="border-b border-slate-200 bg-transparent px-0 py-3 text-sm font-medium normal-case tracking-normal text-[#0B132B] outline-none transition-colors placeholder:text-slate-300 focus:border-[#ff5e14]"
                  />
                </label>
              ))}

              <label className="group flex flex-col gap-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-400 transition-colors duration-300 focus-within:text-[#ff5e14]">
                Select Country
                <select className="border-b border-slate-200 bg-transparent px-0 py-3 text-sm font-medium normal-case tracking-normal text-[#0B132B] outline-none transition-colors focus:border-[#ff5e14]">
                  <option>India</option>
                  <option>USA</option>
                </select>
              </label>

              <label className="group flex flex-col gap-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-400 transition-colors duration-300 focus-within:text-[#ff5e14] sm:col-span-2">
                Your Message *
                <textarea
                  rows="5"
                  required
                  className="resize-none border-b border-slate-200 bg-transparent px-0 py-3 text-sm font-medium normal-case tracking-normal text-[#0B132B] outline-none transition-colors placeholder:text-slate-300 focus:border-[#ff5e14]"
                />
              </label>

              <button className="mt-3 rounded-xl bg-[#ff5e14] py-4 text-xs font-bold uppercase tracking-widest text-white transition-all duration-300 hover:bg-[#0B132B] hover:shadow-[0_10px_30px_rgba(255,90,31,0.2)] sm:col-span-2">
                Send Message
              </button>
            </form>
          </div>

          <aside
            data-visible={contactVisible}
            className={`relative overflow-hidden rounded-3xl bg-[#0B132B] p-10 text-white lg:col-span-5 ${revealBase} delay-150 transition-all duration-700 ease-out`}
          >
            <div
              aria-hidden="true"
              className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#ff5e14]/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-56 w-56 rounded-full bg-white/5 blur-3xl"
            />

            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-[0.32em] text-[#ff5e14]">
                Contact Information
              </p>
              <h3 className="mt-4 text-3xl font-semibold tracking-tight text-white">
                Direct channels for serious project conversations.
              </h3>

              <div className="mt-9 space-y-4">
                {contactCards.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 hover:border-[#ff5e14]/40 hover:bg-white/[0.06]"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#ff5e14]/30 bg-[#ff5e14]/10 text-[#ff5e14] shadow-[0_0_30px_rgba(255,94,20,0.12)] transition-transform duration-300 group-hover:scale-105">
                        <Icon size={18} />
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-[0.22em] text-slate-400">
                          {item.label}
                        </p>
                        <p className="mt-1 text-sm font-medium text-white">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.04] p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#ff5e14]/30 bg-[#ff5e14]/10 text-[#ff5e14]">
                    <Building2 size={18} />
                  </div>
                  <div>
                    <h4 className="font-semibold tracking-wide text-[#ff5e14]">
                      SMIE INDUSTRIES PVT LTD
                    </h4>
                    <span className="mt-2 inline-flex rounded-full border border-white/10 px-3 py-1 text-[0.65rem] uppercase tracking-[0.2em] text-slate-300">
                      ISO 9001 & CE Certified Company
                    </span>
                  </div>
                </div>

                <h3 className="mt-7 text-4xl font-semibold tracking-tight text-[#ff5e14]">
                  9+ Years
                </h3>
                <div className="mt-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-slate-300">
                  <Globe size={15} className="text-[#ff5e14]" />
                  <span>Now Exporting Worldwide</span>
                </div>

                <div className="my-6 border-t border-white/10" />

                <div className="space-y-3">
                  {companyFeatures.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3 text-sm text-slate-300"
                    >
                      <Check size={15} className="text-[#ff5e14]" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>

        <div
          ref={faqRef}
          className="mt-24 grid grid-cols-1 items-start gap-16 lg:grid-cols-12"
        >
          <div
            data-visible={faqVisible}
            className={`lg:sticky lg:top-32 lg:col-span-4 ${revealBase} transition-all duration-700 ease-out`}
          >
            <p className="text-xs font-bold uppercase tracking-[0.32em] text-[#ff5e14]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight text-[#0B132B] md:text-5xl">
              Got Questions? We've Answers
            </h2>
            <p className="mt-6 text-base leading-8 text-slate-500">
              Find quick answers about our services, industries, development
              process, and support.
            </p>

            <div className="group mt-10 overflow-hidden rounded-3xl border border-white bg-white shadow-[0_24px_70px_rgba(15,23,42,0.08)]">
              <img
                src={Faq}
                alt="FAQ support illustration"
                className="h-72 w-full object-cover transition-transform duration-[750ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
              />
            </div>
          </div>

          <div className="lg:col-span-8">
            {faqs.map((item, index) => {
              const isOpen = activeFaq === index;

              return (
                <div
                  key={item.q}
                  data-visible={faqVisible}
                  data-open={isOpen}
                  className={`group relative border-b border-slate-100 bg-transparent py-5 opacity-0 translate-y-8 pointer-events-none transition-all duration-500 ease-out data-[visible=true]:translate-y-0 data-[visible=true]:opacity-100 data-[visible=true]:pointer-events-auto ${
                    index === 0
                      ? "delay-75"
                      : index === 1
                        ? "delay-150"
                        : index === 2
                          ? "delay-[225ms]"
                          : "delay-300"
                  }`}
                >
                  <span className="absolute left-0 top-6 h-0 w-[2px] bg-[#ff5e14] transition-all duration-300 group-data-[open=true]:h-8" />
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-6 pl-5 text-left"
                  >
                    <span className="text-lg font-semibold tracking-tight text-[#0B132B] transition-colors duration-300 group-data-[open=true]:text-[#ff5e14]">
                      {item.q}
                    </span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-[#ff5e14] transition-colors duration-300 group-data-[open=true]:border-[#ff5e14]/30 group-data-[open=true]:bg-[#ff5e14]/10">
                      <Plus
                        size={18}
                        className="transform transition-transform duration-300 group-data-[open=true]:rotate-45"
                      />
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-3xl pl-5 pt-4 text-sm leading-7 text-slate-500 md:text-base">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
