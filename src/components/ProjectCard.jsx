
import { ArrowUpRight, Star } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Link } from "react-router-dom";

export const ProjectCard = ({ project, index = 0 }) => {
  return (
    <div
      className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
      style={{ animationDelay: `${(index + 1) * 100}ms` }}
    >
      {/* Project Image */}
      <div className="relative overflow-hidden aspect-video">

        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60 pointer-events-none" />

        {/* Project Links */}
        <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-100 [@media(hover:hover)_and_(pointer:fine)]:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300">

          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo`}
              title="View Live Demo"
              className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-primary transition-all"
            >
              <ArrowUpRight className="w-5 h-5" />
            </a>
          )}

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} source code`}
              title="View Source Code"
              className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-primary transition-all"
            >
              <FaGithub className="w-5 h-5" />
            </a>
          )}

        </div>

        {/* Featured Badge */}
        {project.featured && (
          <div className="absolute top-4 right-4 pointer-events-none">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background/80 backdrop-blur-md border border-highlight/30 text-highlight text-xs font-medium">
              <Star className="w-3.5 h-3.5 fill-current" />
              Featured
            </span>
          </div>
        )}

      </div>

      {/* Project Information */}
      <div className="p-6 space-y-4">

        {/* Project Category */}
        {project.category && (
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
        )}

        {/* Project Title */}
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
            {project.title}
          </h3>
        </div>

        {/* Project Description */}
        <p className="text-muted-foreground text-sm">
          {project.description}
        </p>

        {/* Technology Tags */}
        <div className="flex flex-wrap gap-2">

          {project.tags.map((tag) => (
            <Link
              key={tag}
              to={`/all-projects?technology=${encodeURIComponent(tag)}`}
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

      </div>
    </div>
  );
};
