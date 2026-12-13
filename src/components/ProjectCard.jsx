
import {
  ArrowUpRight,
  ArrowRight,
  Star,
  Globe,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";
import { Link } from "react-router-dom";

export const ProjectCard = ({ project, index = 0 }) => {
  return (
    <div
      className="
        group glass rounded-2xl
        overflow-hidden animate-fade-in
        md:row-span-1
        flex flex-col h-full
      "
      style={{
        animationDelay: `${(index + 1) * 100}ms`,
      }}
    >

      {/* ==================================
          PROJECT IMAGE
      ================================== */}

      <div className="relative overflow-hidden aspect-video">

        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="
            w-full h-full object-cover
            transition-transform duration-700
            group-hover:scale-110
          "
        />

        {/* Image Overlay */}
        <div className="
          absolute inset-0
          bg-gradient-to-t
          from-card via-card/50 to-transparent
          opacity-60 pointer-events-none
        " />

        {/* ==================================
            INTERACTIVE IMAGE OVERLAY
        ================================== */}

        <div className="
          absolute inset-0
          flex flex-wrap items-center justify-center
          content-center gap-3 p-4
          opacity-100
          [@media(hover:hover)_and_(pointer:fine)]:opacity-0
          group-hover:opacity-100
          group-focus-within:opacity-100
          transition-opacity duration-300
        ">

          {/* View Project Button */}
          <Link
            to={`/projects/${project.slug}`}
            aria-label={`View ${project.title} details`}
            title="View Project Details"
            className="
              inline-flex items-center justify-center
              gap-2 px-5 py-3 rounded-full
              glass text-foreground
              text-sm font-medium
              hover:bg-white/20
              hover:scale-105
              focus-visible:ring-2
              focus-visible:ring-primary
              transition-all duration-300
            "
          >
            View Project
            <ArrowUpRight className="w-5 h-5" />
          </Link>

          {/* Go Live Button */}
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.title} live website`}
              title="Visit Live Website"
              className="
                inline-flex items-center justify-center
                gap-2 px-5 py-3 rounded-full
                bg-primary text-background
                text-sm font-semibold
                hover:brightness-110
                hover:scale-105
                hover:shadow-[0_0_20px_rgba(32,178,166,0.5)]
                focus-visible:ring-2
                focus-visible:ring-primary
                focus-visible:ring-offset-2
                focus-visible:ring-offset-background
                transition-all duration-300
              "
            >
              <Globe className="w-4 h-4" />
              Go Live
              <ArrowUpRight className="w-4 h-4" />
            </a>
          )}

        </div>

        {/* Featured Badge */}
        {project.featured && (
          <div className="
            absolute top-4 right-4
            pointer-events-none
          ">
            <span className="
              inline-flex items-center gap-1.5
              px-3 py-1.5 rounded-full
              bg-background/80 backdrop-blur-md
              border border-highlight/30
              text-highlight text-xs font-medium
            ">
              <Star className="w-3.5 h-3.5 fill-current" />
              Featured
            </span>
          </div>
        )}

      </div>

      {/* ==================================
          PROJECT INFORMATION
      ================================== */}

      <div className="p-6 flex flex-col flex-1 gap-4">

        {/* Project Category */}
        {project.category && (
          <div>
            <Link
              to={`/all-projects?category=${encodeURIComponent(
                project.category
              )}`}
              title={`View ${project.category} projects`}
              className="
                inline-flex items-center
                px-3 py-1.5 rounded-full
                bg-primary/10 border border-primary/20
                text-primary text-xs font-medium
                hover:bg-primary/20
                hover:border-primary/50
                transition-all duration-300
              "
            >
              {project.category}
            </Link>
          </div>
        )}

        {/* Project Title */}
        <div className="flex items-start justify-between gap-4">

          <h3 className="
            text-xl font-semibold
            group-hover:text-primary
            transition-colors
          ">
            <Link
              to={`/projects/${project.slug}`}
              className="hover:text-primary transition-colors"
            >
              {project.title}
            </Link>
          </h3>

        </div>

        {/* Project Description */}
        <p className="
          text-muted-foreground
          text-sm leading-relaxed
        ">
          {project.description}
        </p>

        {/* Technology Tags */}
        <div className="flex flex-wrap gap-2">

          {project.tags.map((tag) => (
            <Link
              key={tag}
              to={`/all-projects?technology=${encodeURIComponent(
                tag
              )}`}
              title={`View projects using ${tag}`}
              className="
                px-4 py-1.5 rounded-full
                bg-surface text-xs font-medium
                border border-border/50
                text-muted-foreground
                hover:border-primary/50
                hover:text-primary
                hover:bg-primary/5
                focus-visible:ring-2
                focus-visible:ring-primary
                transition-all duration-300
              "
            >
              {tag}
            </Link>
          ))}

        </div>

        {/* ==================================
            PROJECT ACTION BUTTONS
        ================================== */}

        <div className="
          flex items-center gap-3
          mt-auto pt-5
          border-t border-border
        ">

          {/* View Project Button */}
          <Link
            to={`/projects/${project.slug}`}
            aria-label={`View ${project.title} details`}
            className="
              flex-1
              inline-flex items-center justify-center
              gap-2 px-4 py-3 rounded-xl
              bg-primary/10
              border border-primary/30
              text-primary text-sm font-medium
              hover:bg-primary
              hover:text-background
              hover:border-primary
              focus-visible:ring-2
              focus-visible:ring-primary
              transition-all duration-300
            "
          >
            View Project
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>

          {/* GitHub Button */}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} source code`}
              title="View Source Code"
              className="
                flex items-center justify-center
                w-12 h-12 shrink-0 rounded-xl
                bg-secondary/50
                border border-border
                text-muted-foreground
                hover:text-primary
                hover:border-primary/50
                hover:bg-primary/10
                focus-visible:ring-2
                focus-visible:ring-primary
                transition-all duration-300
              "
            >
              <FaGithub className="w-5 h-5" />
            </a>
          )}

          {/* Live Demo Button */}
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo`}
              title="View Live Demo"
              className="
                flex items-center justify-center
                w-12 h-12 shrink-0 rounded-xl
                bg-secondary/50
                border border-border
                text-muted-foreground
                hover:text-primary
                hover:border-primary/50
                hover:bg-primary/10
                focus-visible:ring-2
                focus-visible:ring-primary
                transition-all duration-300
              "
            >
              <ArrowUpRight className="w-5 h-5" />
            </a>
          )}

        </div>

      </div>

    </div>
  );
};
