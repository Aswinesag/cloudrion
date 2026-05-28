import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const ServiceCard = ({ service, visible, delayClass = "", offsetClass = "" }) => {
  return (
    <Link
      to={`/services/${service.slug}`}
      data-visible={visible}
      className={`group relative block overflow-hidden rounded-2xl border border-slate-100/80 bg-white/60 p-8 opacity-0 translate-y-8 shadow-[0_4px_20px_rgba(0,0,0,0.01)] backdrop-blur-md transition-all duration-[400ms] ease-out data-[visible=true]:translate-y-0 data-[visible=true]:opacity-100 hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(0,0,0,0.03)] ${delayClass} ${offsetClass}`}
      aria-label={`View details for ${service.title}`}
    >
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-orange-500 to-rose-500 transition-all duration-500 group-hover:w-full"
      />

      <div className="flex items-start justify-between gap-5">
        <div>
          <span className="mt-4 inline-flex rounded-full border border-orange-500/20 bg-orange-500/5 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.22em] text-orange-500">
            {service.pillTag}
          </span>
        </div>

        <ArrowUpRight className="h-5 w-5 text-[#0B132B] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-orange-500" />
      </div>

      <div className="mt-10">
        <h3 className="text-2xl font-semibold tracking-tight text-[#0B132B] transition-colors duration-300 group-hover:text-orange-500">
          {service.title}
        </h3>
      </div>

      <p className="mt-5 text-sm leading-7 text-slate-500">
        {service.description}
      </p>

      <div className="mt-8 border-t border-slate-100 pt-5">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-400">
          Proof Point
        </p>
        <p className="mt-2 text-lg font-semibold text-[#0B132B]">
          {service.metric}
        </p>
      </div>
    </Link>
  );
};

export default ServiceCard;
