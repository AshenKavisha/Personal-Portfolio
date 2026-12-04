
import { useState } from "react";
import { Code2, ArrowUpRight, FolderGit2 } from "lucide-react";
import { Link } from "react-router-dom";

import {
  getTechnologyTag,
  getProjectsBySkill,
} from "@/data/projects";

export const SkillCard = ({ skill }) => {
  const [imageFailed, setImageFailed] = useState(false);

  // Make dark logos visible on the dark background
  const lightLogo = [
    "GitHub",
    "Express.js",
    "Next.js",
  ].includes(skill.name);

  // Find projects related to this skill
  const relatedProjects = getProjectsBySkill(skill.name);

  const projectCount = relatedProjects.length;

  const hasProjects = projectCount > 0;

  // Get the correct technology filter
  const technologyTag = getTechnologyTag(skill.name);

  // Use Link only when related projects exist
  const CardComponent = hasProjects ? Link : "div";

  const cardProps = hasProjects
    ? {
        to: `/all-projects?technology=${encodeURIComponent(
          technologyTag
        )}`,
        title: `View projects using ${skill.name}`,
        "aria-label": `View ${projectCount} ${
          projectCount === 1 ? "project" : "projects"
        } using ${skill.name}`,
      }
    : {};

  return (
    <CardComponent
      {...cardProps}
      className={`
        group glass rounded-2xl
        border border-border
        p-5 relative
        flex flex-col items-center justify-center
        gap-3
        min-h-[180px]
        transition-all duration-300
        hover:border-primary/50
        hover:-translate-y-1
        hover:shadow-[0_0_20px_rgba(32,178,166,0.12)]
        ${
          hasProjects
            ? "cursor-pointer focus-visible:ring-2 focus-visible:ring-primary"
            : ""
        }
      `}
    >
      {/* Navigation Icon */}
      {hasProjects && (
        <ArrowUpRight
          size={16}
          className="
            absolute top-3 right-3
            text-muted-foreground
            group-hover:text-primary
            transition-colors duration-300
          "
        />
      )}

      {/* Technology Logo */}
      <div
        className="
          w-14 h-14
          flex items-center justify-center
          transition-transform duration-300
          group-hover:scale-110
        "
      >
        {!imageFailed && skill.logo ? (
          <img
            src={skill.logo}
            alt={`${skill.name} logo`}
            loading="lazy"
            draggable={false}
            onError={() => setImageFailed(true)}
            className={`w-full h-full object-contain ${
              lightLogo ? "brightness-0 invert" : ""
            }`}
          />
        ) : (
          <Code2
            size={40}
            className="text-primary"
          />
        )}
      </div>

      {/* Technology Name */}
      <h3
        className="
          text-sm font-medium
          text-foreground
          text-center
          transition-colors duration-300
          group-hover:text-primary
        "
      >
        {skill.name}
      </h3>

      {/* Related Project Count */}
      {hasProjects ? (
        <div
          className="
            flex items-center justify-center gap-1.5
            px-2.5 py-1 rounded-full
            bg-primary/10
            border border-primary/20
            text-primary text-xs font-medium
          "
        >
          <FolderGit2 size={12} />

          <span>
            {projectCount}{" "}
            {projectCount === 1 ? "Project" : "Projects"}
          </span>
        </div>
      ) : (
        <span className="text-xs text-muted-foreground">
          Technology
        </span>
      )}
    </CardComponent>
  );
};
