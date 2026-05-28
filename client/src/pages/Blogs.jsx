import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import blogsHeroImg from "../assets/Blogs.jpg";

const blogs = [

  {
    id: 1,
    title: "Future of AI in Industry",
    body: "Artificial Intelligence is transforming industries rapidly and reshaping the future of automation.",
    category: "Technology",
    image:
      "https://plus.unsplash.com/premium_photo-1683121710572-7723bd2e235d?w=500&auto=format&fit=crop&q=60",
  },
  {
    id: 2,
    title: "Machine Maintenance Guide",
    body: "Regular maintenance ensures long-term efficiency and reduces unexpected breakdowns.",
    category: "Maintenance",
    image:
      "https://images.unsplash.com/photo-1742163960865-e962c359dc60?w=500&auto=format&fit=crop&q=60",
  },
  {
    id: 3,
    title: "Boost Efficiency in 2026",
    body: "Efficiency is key to business growth in modern industries with smart optimization strategies.",
    category: "Efficiency",
    image:
      "https://images.unsplash.com/photo-1582489853490-cd3a53eb4530?w=500&auto=format&fit=crop&q=60",
  },
];

const Blogs = () => {
  const gridRef = useRef(null);
  const [gridVisible, setGridVisible] = useState(false);

  useEffect(() => {
    const node = gridRef.current;

    if (!node || gridVisible) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setGridVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.15,
      }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [gridVisible]);

  const revealDelays = ["delay-75", "delay-150", "delay-[225ms]"];

  return (
    <section className="min-h-screen bg-[#f8fafc]">
      {/* Premium edge-to-edge banner */}
      <section
        className="relative w-full h-[420px] md:h-[480px] flex items-center overflow-hidden mb-20"
        style={{ backgroundImage: `url(${blogsHeroImg})` }}
      >
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat w-full h-full" />
        <div className="absolute inset-0 bg-slate-950/45 backdrop-blur-[1px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full text-left">
          <p className="text-orange-400 font-mono text-xs tracking-[0.3em] font-bold mb-4 block uppercase">
            INSIGHTS & ARTICLES
          </p>

          <h1 className="text-white text-5xl md:text-7xl font-bold leading-tight max-w-4xl">
            Our Latest Blogs
          </h1>

          <p className="text-white/80 max-w-2xl mt-6 text-base md:text-lg leading-relaxed">
            Stay updated with the latest insights, trends, and innovations in
            industry and technology.
          </p>
        </div>
      </section>


      <div
        ref={gridRef}
        className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-20 md:grid-cols-2 lg:grid-cols-3 lg:gap-10"
      >
        {blogs.map((blog, index) => (
          <article
            key={blog.id}
            data-visible={gridVisible}
            className={`group flex translate-y-8 flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white opacity-0 shadow-[0_4px_20px_rgba(0,0,0,0.01)] transition-all duration-[400ms] ease-out data-[visible=true]:translate-y-0 data-[visible=true]:opacity-100 hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(0,0,0,0.04)] ${
              revealDelays[index] ?? "delay-[300ms]"
            }`}
          >
            <div className="relative overflow-hidden rounded-t-2xl">
              <img
                src={blog.image}
                alt={blog.title}
                className="h-60 w-full object-cover transition-transform duration-[750ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
              />

              <span className="absolute left-4 top-4 rounded-full border border-white/50 bg-white/80 px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#0B132B] shadow-sm backdrop-blur-md">
                {blog.category}
              </span>
            </div>

            <div className="flex flex-grow flex-col p-6">
              <h3 className="line-clamp-2 text-xl font-semibold text-slate-900 transition-colors duration-300 group-hover:text-orange-500">
                {blog.title}
              </h3>

              <p className="mt-4 line-clamp-3 text-sm leading-7 text-slate-600">
                {blog.body}
              </p>

              <a
                href="#"
                className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-orange-500"
              >
                Explore Article
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Blogs;
