
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";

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
      </div>

      {/* Project Information */}
      <div className="p-6 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
            {project.title}
          </h3>
        </div>

        <p className="text-muted-foreground text-sm">
          {project.description}
        </p>

        {/* Technology Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
