
import { useState } from "react";
import {
  BriefcaseBusiness,
  GraduationCap,
  Code2,
  CalendarDays,
  MapPin,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Clock,
} from "lucide-react";

import { experiences } from "@/data/experience";

const categories = [
  "All",
  "Experience",
  "Education",
  "Milestones",
];

// Select an icon based on the entry type
const getIcon = (type) => {
  switch (type) {
    case "Experience":
      return BriefcaseBusiness;

    case "Education":
      return GraduationCap;

    case "Milestones":
      return Code2;

    default:
      return BriefcaseBusiness;
  }
};

// Reusable career card
const ExperienceCard = ({ experience, index }) => {
  const [expanded, setExpanded] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  const Icon = getIcon(experience.type);

  const hasDetails =
    experience.responsibilities?.length > 0 ||
    experience.technologies?.length > 0;

  return (
    <div
      className="relative pl-12 md:pl-20 pb-10 last:pb-0 animate-fade-in"
      style={{
        animationDelay: `${index * 100}ms`,
      }}
    >
      {/* Timeline Icon */}
      <div
        className="absolute left-0 top-5 w-10 h-10 md:w-12 md:h-12
        rounded-full bg-background border border-primary/50
        flex items-center justify-center z-10 timeline-glow"
      >
        <Icon className="w-5 h-5 text-primary" />
      </div>

      {/* Career Card */}
      <article
        className="glass rounded-2xl p-5 md:p-8
        border border-border/50 hover:border-primary/30
        transition-colors duration-300"
      >
        {/* Category and Current Status */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <span
            className="px-3 py-1 rounded-full bg-primary/10
            text-primary text-xs font-medium"
          >
            {experience.type}
          </span>

          {experience.current && (
            <span className="flex items-center gap-2 text-primary text-xs">
              <span className="relative flex h-2 w-2">
                <span
                  className="animate-ping absolute inline-flex
                  h-full w-full rounded-full bg-primary opacity-75"
                />

                <span
                  className="relative inline-flex rounded-full
                  h-2 w-2 bg-primary"
                />
              </span>

              Current
            </span>
          )}
        </div>

        {/* Organization Logo and Title */}
        <div className="flex items-start gap-4">
          <div
            className="w-14 h-14 md:w-16 md:h-16 shrink-0
            rounded-xl bg-surface border border-border
            flex items-center justify-center overflow-hidden"
          >
            {experience.logo && !logoFailed ? (
              <img
                src={experience.logo}
                alt={`${experience.organization} logo`}
                loading="lazy"
                onError={() => setLogoFailed(true)}
                className="w-full h-full object-contain p-2"
              />
            ) : (
              <Icon className="w-7 h-7 text-primary" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-xl md:text-2xl font-semibold text-foreground">
              {experience.title}
            </h3>

            {experience.link ? (
              <a
                href={experience.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2
                text-primary text-sm md:text-base
                font-medium hover:underline mt-1"
              >
                {experience.organization}

                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            ) : (
              <p className="text-primary font-medium mt-1">
                {experience.organization}
              </p>
            )}

            {experience.specialization && (
              <p className="text-muted-foreground text-sm mt-1">
                {experience.specialization}
              </p>
            )}

            {experience.employmentType && (
              <p className="text-muted-foreground text-sm mt-1">
                {experience.employmentType}
                {experience.workArrangement &&
                  ` · ${experience.workArrangement}`}
              </p>
            )}
          </div>
        </div>

        {/* Date, Location and Duration */}
        <div className="flex flex-wrap gap-x-5 gap-y-3 mt-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <CalendarDays className="w-4 h-4 text-primary" />

            <span>{experience.period}</span>
          </div>

          {experience.location && (
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />

              <span>{experience.location}</span>
            </div>
          )}

          {experience.duration && (
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />

              <span>{experience.duration}</span>
            </div>
          )}
        </div>

        {/* Description */}
        <p className="text-muted-foreground leading-relaxed mt-6">
          {experience.description}
        </p>

        {/* Expandable Content */}
        {expanded && (
          <div
            id={`experience-details-${experience.id}`}
            className="mt-6 space-y-6 animate-fade-in"
          >
            {/* Responsibilities */}
            {experience.responsibilities?.length > 0 && (
              <div>
                <h4 className="text-foreground font-semibold mb-4">
                  {experience.type === "Experience"
                    ? "Training Scope & Responsibilities"
                    : experience.type === "Education"
                    ? "Areas of Study"
                    : "Key Activities & Projects"}
                </h4>

                <ul className="space-y-3">
                  {experience.responsibilities.map(
                    (responsibility, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3
                        text-sm text-muted-foreground leading-relaxed"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full
                          bg-primary mt-2 shrink-0"
                        />

                        <span>{responsibility}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            )}

            {/* Technologies */}
            {experience.technologies?.length > 0 && (
              <div>
                <h4 className="font-semibold text-foreground mb-3">
                  Skills & Technologies
                </h4>

                <div className="flex flex-wrap gap-2">
                  {experience.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="px-3 py-1.5 rounded-full
                      bg-surface border border-border/50
                      text-xs text-muted-foreground
                      hover:border-primary/50 hover:text-primary
                      transition-colors duration-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Show More / Show Less Button */}
        {hasDetails && (
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={
              expanded
                ? `experience-details-${experience.id}`
                : undefined
            }
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-2 mt-6
            text-primary text-sm font-medium
            hover:text-primary/80 transition-colors"
          >
            {expanded ? "Show Less" : "Show More"}

            {expanded ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>
        )}
      </article>
    </div>
  );
};

// Main Career Journey Section
export const Experience = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredExperiences =
    activeCategory === "All"
      ? experiences
      : experiences.filter(
          (experience) => experience.type === activeCategory
        );

  return (
    <section
      id="experience"
      className="py-32 relative overflow-hidden scroll-mt-20"
    >
      {/* Background Glow */}
      <div
        className="absolute top-1/4 right-0 w-96 h-96
        bg-primary/5 rounded-full blur-3xl pointer-events-none"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span
            className="text-primary text-sm font-medium
            tracking-wider uppercase animate-fade-in"
          >
            Career Journey
          </span>

          <h2
            className="text-4xl md:text-5xl font-bold mt-4
            leading-tight animate-fade-in animation-delay-100"
          >
            My path to{" "}
            <span className="font-serif italic font-normal">
              professional growth.
            </span>
          </h2>

          <p
            className="text-muted-foreground mt-6
            animate-fade-in animation-delay-200"
          >
            A timeline of my professional experience, education,
            technical achievements, and continuous learning journey.
          </p>
        </div>

        {/* Category Filters */}
        <div
          className="flex flex-wrap justify-center gap-3 mb-16
          animate-fade-in animation-delay-300"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 rounded-full text-sm
                font-medium border transition-all duration-300
                ${
                  activeCategory === category
                    ? "bg-primary text-background border-primary shadow-lg shadow-primary/20"
                    : "bg-surface text-muted-foreground border-border hover:border-primary/50 hover:text-primary"
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          {filteredExperiences.length > 0 ? (
            <div className="relative">
              {/* Vertical Timeline Line */}
              <div
                className="absolute left-5 md:left-6 top-5 bottom-0
                w-px bg-gradient-to-b from-primary
                via-primary/30 to-transparent"
              />

              {filteredExperiences.map((experience, index) => (
                <ExperienceCard
                  key={experience.id}
                  experience={experience}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className="glass rounded-2xl p-12 text-center">
              <BriefcaseBusiness className="w-10 h-10 text-primary mx-auto mb-4" />

              <h3 className="text-xl font-semibold">
                No entries yet
              </h3>

              <p className="text-muted-foreground mt-2">
                More milestones will be added as my journey continues.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
