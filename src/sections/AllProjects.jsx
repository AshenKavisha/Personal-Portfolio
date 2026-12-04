
import {
  ArrowUpRight,
  ArrowLeft,
  Search,
  SearchX,
  RotateCcw,
  SlidersHorizontal,
  ChevronDown,
  X,
} from "lucide-react";

import { Link, useSearchParams } from "react-router-dom";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
import { ProjectCard } from "@/components/ProjectCard";

import {
  projects,
  projectCategories,
  projectTechnologies,
} from "@/data/projects";

export const AllProjects = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Filter values
  const searchQuery = searchParams.get("search") || "";
  const activeCategory = searchParams.get("category") || "All";
  const selectedTechnology = searchParams.get("technology") || "All";
  const sortBy = searchParams.get("sort") || "default";

  // Update individual filters
  const updateFilter = (key, value, defaultValue) => {
    setSearchParams(
      (previousParams) => {
        const params = new URLSearchParams(previousParams);

        if (value === defaultValue || value === "") {
          params.delete(key);
        } else {
          params.set(key, value);
        }

        return params;
      },
      { replace: true }
    );
  };

  // Reset all filters
  const resetFilters = () => {
    setSearchParams({}, { replace: true });
  };

  // Check whether any filters are active
  const hasActiveFilters =
    searchQuery !== "" ||
    activeCategory !== "All" ||
    selectedTechnology !== "All" ||
    sortBy !== "default";

  // Filter projects
  const filteredProjects = projects.filter((project) => {
    const query = searchQuery.trim().toLowerCase();

    const searchableText = [
      project.title,
      project.description,
      project.category,
      ...project.tags,
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = searchableText.includes(query);

    const matchesCategory =
      activeCategory === "All" ||
      project.category === activeCategory;

    const matchesTechnology =
      selectedTechnology === "All" ||
      project.tags.includes(selectedTechnology);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesTechnology
    );
  });

  // Sort filtered projects
  const sortedProjects = [...filteredProjects].sort((a, b) => {
    switch (sortBy) {
      case "az":
        return a.title.localeCompare(b.title);

      case "za":
        return b.title.localeCompare(a.title);

      case "featured":
        return Number(b.featured) - Number(a.featured);

      default:
        return 0;
    }
  });

  return (
    <section
      id="all-projects"
      className="py-32 relative overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">

        {/* Page Header */}
        <div className="mb-12">

          <Link
            to="/"
            className="
              inline-flex items-center gap-2
              text-sm text-muted-foreground
              hover:text-primary transition-colors
            "
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          <div className="mx-auto max-w-3xl text-center mt-8">

            <span className="text-primary text-sm font-medium tracking-wider uppercase animate-fade-in">
              All Projects
            </span>

            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100">
              Complete Project{" "}
              <span className="text-primary glow-text">
                Portfolio
              </span>
            </h2>

            <p className="text-muted-foreground animate-fade-in animation-delay-200">
              Browse through all of my projects, from complex
              web applications to innovative tools that solve
              real-world problems.
            </p>

          </div>
        </div>

        {/* Search and Filter Panel */}
        <div className="glass rounded-2xl border border-border p-5 md:p-6 mb-10">

          {/* Filter Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">

            <div className="flex items-center gap-2">
              <SlidersHorizontal
                size={20}
                className="text-primary"
              />

              <h3 className="font-semibold text-foreground">
                Explore Projects
              </h3>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="
                  flex items-center gap-2
                  text-sm text-muted-foreground
                  hover:text-primary transition-colors
                "
              >
                <RotateCcw size={15} />
                Reset Filters
              </button>
            )}

          </div>

          {/* Search Bar */}
          <div className="relative mb-6">

            <Search
              size={20}
              className="
                absolute left-4 top-1/2
                -translate-y-1/2
                text-muted-foreground
                pointer-events-none
              "
            />

            <input
              type="search"
              aria-label="Search projects"
              placeholder="Search projects, technologies, or keywords..."
              value={searchQuery}
              onChange={(event) =>
                updateFilter(
                  "search",
                  event.target.value,
                  ""
                )
              }
              className="
                w-full bg-background/60
                border border-border rounded-xl
                pl-12 pr-12 py-4
                text-sm text-foreground
                placeholder:text-muted-foreground
                focus:outline-none focus:border-primary
                focus:ring-1 focus:ring-primary/30
                transition-all
                [&::-webkit-search-cancel-button]:hidden
              "
            />

            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() =>
                  updateFilter("search", "", "")
                }
                className="
                  absolute right-4 top-1/2
                  -translate-y-1/2
                  text-muted-foreground
                  hover:text-primary transition-colors
                "
              >
                <X size={18} />
              </button>
            )}

          </div>

          {/* Category Filters */}
          <div className="mb-6">

            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-3">
              Project Category
            </p>

            <div className="flex flex-wrap gap-2">

              {projectCategories.map((category) => {
                const count =
                  category === "All"
                    ? projects.length
                    : projects.filter(
                        (project) =>
                          project.category === category
                      ).length;

                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={activeCategory === category}
                    onClick={() =>
                      updateFilter(
                        "category",
                        category,
                        "All"
                      )
                    }
                    className={`
                      flex items-center gap-2
                      px-4 py-2 rounded-full
                      text-xs md:text-sm font-medium
                      border transition-all duration-300
                      ${
                        activeCategory === category
                          ? "bg-primary text-background border-primary"
                          : "bg-background/40 text-muted-foreground border-border hover:text-primary hover:border-primary/50"
                      }
                    `}
                  >
                    {category}

                    <span
                      className={`
                        text-xs px-2 py-0.5 rounded-full
                        ${
                          activeCategory === category
                            ? "bg-background/15"
                            : "bg-muted"
                        }
                      `}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}

            </div>
          </div>

          {/* Technology and Sorting Filters */}
          <div className="grid sm:grid-cols-2 gap-4">

            {/* Technology Filter */}
            <div>

              <label
                htmlFor="technology-filter"
                className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-3"
              >
                Filter by Technology
              </label>

              <div className="relative">

                <select
                  id="technology-filter"
                  value={selectedTechnology}
                  onChange={(event) =>
                    updateFilter(
                      "technology",
                      event.target.value,
                      "All"
                    )
                  }
                  className="
                    w-full appearance-none
                    bg-background text-foreground
                    border border-border rounded-xl
                    px-4 py-3 pr-10 text-sm
                    focus:outline-none focus:border-primary
                    transition-colors cursor-pointer
                  "
                >
                  {projectTechnologies.map((technology) => (
                    <option
                      key={technology}
                      value={technology}
                    >
                      {technology === "All"
                        ? "All Technologies"
                        : technology}
                    </option>
                  ))}
                </select>

                <ChevronDown
                  size={18}
                  className="
                    absolute right-4 top-1/2
                    -translate-y-1/2
                    text-muted-foreground
                    pointer-events-none
                  "
                />

              </div>
            </div>

            {/* Sorting Filter */}
            <div>

              <label
                htmlFor="sort-filter"
                className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-3"
              >
                Sort Projects
              </label>

              <div className="relative">

                <select
                  id="sort-filter"
                  value={sortBy}
                  onChange={(event) =>
                    updateFilter(
                      "sort",
                      event.target.value,
                      "default"
                    )
                  }
                  className="
                    w-full appearance-none
                    bg-background text-foreground
                    border border-border rounded-xl
                    px-4 py-3 pr-10 text-sm
                    focus:outline-none focus:border-primary
                    transition-colors cursor-pointer
                  "
                >
                  <option value="default">
                    Default Order
                  </option>

                  <option value="featured">
                    Featured First
                  </option>

                  <option value="az">
                    Name: A–Z
                  </option>

                  <option value="za">
                    Name: Z–A
                  </option>
                </select>

                <ChevronDown
                  size={18}
                  className="
                    absolute right-4 top-1/2
                    -translate-y-1/2
                    text-muted-foreground
                    pointer-events-none
                  "
                />

              </div>
            </div>

          </div>
        </div>

        {/* Results Count */}
        <div
          aria-live="polite"
          className="flex flex-wrap items-center justify-between gap-3 mb-6"
        >
          <p className="text-sm text-muted-foreground">
            Showing{" "}
            <span className="text-primary font-semibold">
              {sortedProjects.length}
            </span>{" "}
            of{" "}
            <span className="text-foreground font-medium">
              {projects.length}
            </span>{" "}
            projects
          </p>

          {activeCategory !== "All" && (
            <span className="text-xs text-primary bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">
              {activeCategory}
            </span>
          )}
        </div>

        {/* Project Results */}
        {sortedProjects.length > 0 ? (

          <div className="grid md:grid-cols-2 gap-8">

            {sortedProjects.map((project, idx) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={idx}
              />
            ))}

          </div>

        ) : (

          /* Empty Results State */
          <div className="glass border border-border rounded-2xl py-16 px-6 text-center">

            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <SearchX
                size={36}
                className="text-primary"
              />
            </div>

            <h3 className="text-2xl font-semibold mb-3">
              No Projects Found
            </h3>

            <p className="text-muted-foreground max-w-md mx-auto mb-6">
              No projects match your current search or filters.
              Try a different keyword or reset your filters
              to explore all projects.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="
                inline-flex items-center gap-2
                px-6 py-3 rounded-full
                bg-primary text-background
                font-medium text-sm
                hover:bg-primary/80
                transition-colors
              "
            >
              <RotateCcw size={16} />
              Reset All Filters
            </button>

          </div>

        )}

        {/* GitHub Profile Button */}
        <div className="text-center mt-12 animate-fade-in animation-delay-500">

          <AnimatedBorderButton
            as="a"
            href="https://github.com/AshenKavisha"
            target="_blank"
            rel="noopener noreferrer"
          >
            View GitHub Profile
            <ArrowUpRight className="w-5 h-5" />
          </AnimatedBorderButton>

        </div>

      </div>
    </section>
  );
};
