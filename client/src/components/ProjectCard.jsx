import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const ProjectCard = ({ id, title, image, description }) => {
  return (
    <Link
      to={`/products/${id}`}
      className="block bg-white/70 border border-slate-100 backdrop-blur-md p-8 rounded-2xl relative overflow-hidden group transition-all duration-500 transform-gpu ease-out hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(0,0,0,0.03)]"
    >
      {/* Invisible tracing line that reveals on hover */}
      <div className="absolute left-0 bottom-0 h-[2px] bg-gradient-to-r from-[#FF5A1F] via-[#FF5A1F] to-transparent w-0 group-hover:w-full transition-all duration-500" />

      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="font-bold text-slate-900 group-hover:text-orange-500 transition-colors text-lg md:text-xl leading-tight">
            {title}
          </h3>
          <p className="mt-3 text-slate-600 text-sm leading-relaxed line-clamp-3">
            {description}
          </p>
        </div>

        <div className="shrink-0">
          <ArrowUpRight
            size={18}
            className="text-slate-700/80 group-hover:text-orange-500 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </div>
      </div>

      {/* Image presentation */}
      <div className="mt-6 overflow-hidden rounded-xl border border-slate-200/70">
        <img
          src={image}
          alt={title}
          className="w-full h-40 object-cover transition-transform duration-750 ease-out group-hover:scale-105"
        />
      </div>

      {/* Subtle micro-glow */}
      <div className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-orange-500/10 opacity-0 group-hover:opacity-100 blur-3xl transition-opacity duration-500" />
    </Link>
  );
};

export default ProjectCard;
