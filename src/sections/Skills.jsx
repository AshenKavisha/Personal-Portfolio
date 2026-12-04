
import { useState } from "react";
import {
  Code2,
  Layers3,
  FolderGit2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

import { skills, skillCategories } from "@/data/skills";
import { projects } from "@/data/projects";
import { SkillCard } from "@/components/SkillCard";

export const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [showAll, setShowAll] = useState(false);

  const initialLimit = 12;

  // Filter technologies by category
  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((skill) =>
          skill.categories.includes(activeCategory)
        );

  // Control how many technologies are displayed
  const visibleSkills =
    showAll || activeCategory !== "All"
      ? filteredSkills
      : filteredSkills.slice(0, initialLimit);

  // Handle category selection
  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setShowAll(false);
  };

  // Dynamic statistics
  const stats = [
    {
      icon: Code2,
      value: skills.length,
      label: "Technologies",
    },
    {
      icon: Layers3,
      value: skillCategories.length - 1,
      label: "Skill Categories",
    },
    {
      icon: FolderGit2,
      value: projects.length,
      label: "Projects Built",
    },
  ];

  return (
    <section
      id="skills"
      className="py-24 relative overflow-hidden"
    >
      {/* Background Glow */}
      <div
        className="
          absolute top-1/2 left-1/2
          -translate-x-1/2 -translate-y-1/2
          w-[600px] h-[600px]
          bg-primary/5 blur-[150px]
          rounded-full pointer-events-none
        "
      />

      <div className="container mx-auto px-6 relative z-10">

        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">

          <span className="text-primary text-sm font-medium tracking-wider uppercase">
            My Tech Stack
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            Technical{" "}
            <span className="text-primary glow-text">
              Skills
            </span>
          </h2>

          <p className="text-muted-foreground leading-relaxed">
            Technologies, frameworks, and tools I use
            across software development, artificial
            intelligence, data science, and DevOps.
          </p>

        </div>

        {/* Statistics */}
        <div className="grid grid-cols-3 gap-3 md:gap-6 max-w-3xl mx-auto mb-12">

          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="
                  glass rounded-2xl
                  border border-border
                  p-4 md:p-6
                  text-center
                  transition-colors
                  hover:border-primary/40
                "
              >
                <Icon
                  size={24}
                  className="text-primary mx-auto mb-3"
                />

                <div className="text-2xl md:text-3xl font-bold text-primary">
                  {stat.value}
                </div>

                <p className="text-xs md:text-sm text-muted-foreground mt-2">
                  {stat.label}
                </p>
              </div>
            );
          })}

        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-10">

          {skillCategories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => handleCategoryChange(category)}
              className={`
                px-4 py-2 rounded-full
                text-xs md:text-sm font-medium
                border transition-all duration-300
                ${
                  activeCategory === category
                    ? "bg-primary text-background border-primary"
                    : "glass text-muted-foreground border-border hover:text-primary hover:border-primary/50"
                }
              `}
            >
              {category}
            </button>
          ))}

        </div>

        {/* Results Count */}
        <div className="mb-5 text-sm text-muted-foreground">
          Showing {visibleSkills.length} of{" "}
          {filteredSkills.length} technologies
        </div>

        {/* Technology Cards */}
        <div
          className="
            grid grid-cols-2
            sm:grid-cols-3
            md:grid-cols-4
            lg:grid-cols-6
            gap-4
          "
        >
          {visibleSkills.map((skill) => (
            <SkillCard
              key={skill.id}
              skill={skill}
            />
          ))}
        </div>

        {/* Show All / Show Less Button */}
        {activeCategory === "All" &&
          filteredSkills.length > initialLimit && (
            <div className="flex justify-center mt-10">

              <button
                type="button"
                aria-expanded={showAll}
                onClick={() => setShowAll(!showAll)}
                className="
                  glass rounded-full
                  border border-primary/30
                  px-6 py-3
                  flex items-center gap-2
                  text-primary font-medium text-sm
                  hover:bg-primary/10
                  hover:border-primary
                  transition-all duration-300
                "
              >
                {showAll ? (
                  <>
                    Show Less
                    <ChevronUp size={18} />
                  </>
                ) : (
                  <>
                    View All {skills.length} Technologies
                    <ChevronDown size={18} />
                  </>
                )}
              </button>

            </div>
          )}

      </div>
    </section>
  );
};
