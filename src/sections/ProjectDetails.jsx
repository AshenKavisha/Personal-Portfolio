
import { useState, useEffect, useRef } from "react";

import {
  ArrowLeft,
  ArrowUpRight,
  ArrowDown,
  Star,
  Layers3,
  Target,
  Lightbulb,
  CheckCircle2,
  Workflow,
  UserRound,
  Images,
  Maximize2,
  FolderGit2,
  FileText,
  X,
  ChevronLeft,
  ChevronRight,
  SearchX,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

import { Link, useParams } from "react-router-dom";

import {
  getProjectBySlug,
  getRelatedProjects,
} from "@/data/projects";

import { getProjectDetails } from "@/data/projectDetails";

import { ProjectCard } from "@/components/ProjectCard";

import { ProjectVideo } from "../components/ProjectVideo";


// ==========================================
// REUSABLE SECTION HEADING
// ==========================================

const SectionHeading = ({ icon: Icon, title }) => {
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="p-3 rounded-xl bg-primary/10 border border-primary/20">
        <Icon size={22} className="text-primary" />
      </div>

      <h2 className="text-xl md:text-2xl font-semibold text-foreground">
        {title}
      </h2>
    </div>
  );
};


// ==========================================
// SCREENSHOT PREVIEW MODAL
// ==========================================

const ScreenshotModal = ({
  screenshots,
  activeIndex,
  onClose,
  onChange,
}) => {
  const dialogRef = useRef(null);

  const screenshot = screenshots[activeIndex];

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;

    dialog.showModal();

    document.body.style.overflow = "hidden";

    return () => {
      if (dialog.open) {
        dialog.close();
      }

      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const previousImage = () => {
    onChange(
      (activeIndex - 1 + screenshots.length) %
        screenshots.length
    );
  };

  const nextImage = () => {
    onChange(
      (activeIndex + 1) % screenshots.length
    );
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Project screenshot preview"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      onKeyDown={(event) => {
        if (screenshots.length <= 1) return;

        if (event.key === "ArrowLeft") {
          previousImage();
        }

        if (event.key === "ArrowRight") {
          nextImage();
        }
      }}
      className="
        fixed inset-0 m-auto
        w-[95%] max-w-6xl
        max-h-[95vh]
        bg-card text-foreground
        border border-border
        rounded-2xl
        p-0 overflow-y-auto
        backdrop:bg-black/85
        backdrop:backdrop-blur-sm
      "
    >
      {/* Modal Header */}
      <div className="flex items-center justify-between gap-4 p-5 border-b border-border">
        <div>
          <h3 className="font-semibold">
            Project Screenshot
          </h3>

          <p className="text-xs text-muted-foreground mt-1">
            {activeIndex + 1} of {screenshots.length}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close screenshot preview"
          className="
            p-2 rounded-full
            bg-secondary
            hover:bg-primary/20
            hover:text-primary
            transition-colors
          "
        >
          <X size={22} />
        </button>
      </div>

      {/* Screenshot */}
      <div className="relative bg-background p-3 md:p-6">
        <img
          src={screenshot.src}
          alt={screenshot.caption}
          className="
            w-full max-h-[70vh]
            object-contain rounded-xl
          "
        />

        {/* Previous and Next Buttons */}
        {screenshots.length > 1 && (
          <>
            <button
              type="button"
              onClick={previousImage}
              aria-label="Previous screenshot"
              className="
                absolute left-4 top-1/2
                -translate-y-1/2
                p-3 rounded-full
                bg-card/90 border border-border
                hover:text-primary
                transition-colors
              "
            >
              <ChevronLeft size={24} />
            </button>

            <button
              type="button"
              onClick={nextImage}
              aria-label="Next screenshot"
              className="
                absolute right-4 top-1/2
                -translate-y-1/2
                p-3 rounded-full
                bg-card/90 border border-border
                hover:text-primary
                transition-colors
              "
            >
              <ChevronRight size={24} />
            </button>
          </>
        )}
      </div>

      {/* Modal Footer */}
      <div className="p-5 border-t border-border">
        <p className="text-sm text-muted-foreground text-center">
          {screenshot.caption}
        </p>
      </div>
    </dialog>
  );
};


// ==========================================
// MAIN PROJECT DETAILS PAGE
// ==========================================

export const ProjectDetails = () => {
  const { slug } = useParams();

  // Find the selected project
  const project = getProjectBySlug(slug);

  // Find extended project information
  const details = getProjectDetails(slug);

  // Screenshot modal state
  const [activeScreenshot, setActiveScreenshot] =
    useState(null);

  // Reset screenshot selection when changing projects
  useEffect(() => {
    setActiveScreenshot(null);
  }, [slug]);

  // Update browser tab title
  useEffect(() => {
    const previousTitle = document.title;

    document.title = project
      ? `${project.title} | Ashen Kavisha`
      : "Project Not Found | Ashen Kavisha";

    return () => {
      document.title = previousTitle;
    };
  }, [project]);


  // ==========================================
  // PROJECT NOT FOUND
  // ==========================================

  if (!project) {
    return (
      <section className="min-h-[80vh] flex items-center justify-center px-6 py-32">
        <div className="text-center max-w-lg">
          <div className="inline-flex p-6 rounded-full bg-primary/10 mb-6">
            <SearchX size={50} className="text-primary" />
          </div>

          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Project Not Found
          </h1>

          <p className="text-muted-foreground mb-8">
            The project you are looking for does not exist
            or may have been moved.
          </p>

          <Link
            to="/all-projects"
            className="
              inline-flex items-center gap-2
              px-6 py-3 rounded-full
              bg-primary text-background
              font-medium
              hover:bg-primary/80
              transition-colors
            "
          >
            <ArrowLeft size={18} />
            Back to All Projects
          </Link>
        </div>
      </section>
    );
  }


  // ==========================================
  // PREPARE PROJECT DATA
  // ==========================================

  const relatedProjects = getRelatedProjects(project, 3);

  const screenshots =
    details?.screenshots?.length > 0
      ? details.screenshots
      : project.image
        ? [
            {
              src: project.image,
              caption: `${project.title} overview`,
            },
          ]
        : [];


  return (
    <section className="relative py-32 overflow-hidden">

      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="
          absolute top-0 right-0
          w-[500px] h-[500px]
          bg-primary/5 rounded-full
          blur-3xl
        " />

        <div className="
          absolute bottom-0 left-0
          w-[400px] h-[400px]
          bg-primary/5 rounded-full
          blur-3xl
        " />
      </div>

      <div className="relative container mx-auto px-6">

        {/* ==================================
            BACK NAVIGATION
        ================================== */}

        <Link
          to="/all-projects"
          className="
            inline-flex items-center gap-2
            text-muted-foreground
            hover:text-primary
            transition-colors mb-10
          "
        >
          <ArrowLeft size={18} />
          Back to All Projects
        </Link>


        {/* ==================================
            PROJECT HEADER
        ================================== */}

        <div className="max-w-4xl mb-10">

          {/* Project Labels */}
          <div className="flex flex-wrap items-center gap-3 mb-5">

            <Link
              to={`/all-projects?category=${encodeURIComponent(
                project.category
              )}`}
              className="
                px-4 py-1.5 rounded-full
                text-sm text-primary
                bg-primary/10 border border-primary/20
                hover:bg-primary/20
                transition-colors
              "
            >
              {project.category}
            </Link>

            {project.featured && (
              <span className="
                inline-flex items-center gap-2
                px-4 py-1.5 rounded-full
                text-sm text-highlight
                bg-highlight/10
                border border-highlight/20
              ">
                <Star size={14} />
                Featured Project
              </span>
            )}

            {details?.projectType && (
              <span className="
                px-4 py-1.5 rounded-full
                text-sm text-muted-foreground
                bg-secondary border border-border
              ">
                {details.projectType}
              </span>
            )}
          </div>

          {/* Project Title */}
          <h1 className="
            text-4xl md:text-5xl lg:text-6xl
            font-bold leading-tight
            text-foreground mb-5
          ">
            {project.title}
          </h1>

          {/* Tagline */}
          <p className="
            text-lg md:text-xl
            text-muted-foreground
            leading-relaxed mb-8
          ">
            {details?.tagline || project.description}
          </p>

          {/* External Links */}
          <div className="flex flex-wrap items-center gap-4">

            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex items-center gap-2
                  px-6 py-3 rounded-full
                  bg-primary text-background
                  font-medium
                  hover:bg-primary/80
                  transition-colors
                "
              >
                Live Demo
                <ArrowUpRight size={18} />
              </a>
            )}

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex items-center gap-2
                  px-6 py-3 rounded-full
                  border border-border
                  text-foreground
                  hover:border-primary/50
                  hover:text-primary
                  transition-colors
                "
              >
                <FaGithub size={20} />
                Source Code
                <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>


        {/* ==================================
            MAIN PROJECT IMAGE
        ================================== */}

        {screenshots.length > 0 && (
          <button
            type="button"
            onClick={() => setActiveScreenshot(0)}
            aria-label="Expand project screenshot"
            className="
              group relative block w-full
              glass rounded-2xl
              border border-border
              overflow-hidden mb-10
              cursor-pointer
            "
          >
            <img
              src={screenshots[0].src}
              alt={screenshots[0].caption}
              className="
                w-full max-h-[600px]
                object-contain
                bg-card
                transition-transform duration-500
                group-hover:scale-[1.02]
              "
            />

            <div className="
              absolute bottom-4 right-4
              flex items-center gap-2
              px-4 py-2 rounded-full
              bg-background/90
              border border-border
              text-sm text-foreground
              group-hover:text-primary
              transition-colors
            ">
              <Maximize2 size={16} />
              Expand Image
            </div>
          </button>
        )}


        {/* ==================================
            PROJECT METRICS
        ================================== */}

        {details?.metrics?.length > 0 && (
          <div className="
            grid grid-cols-2 lg:grid-cols-4
            gap-4 mb-12
          ">
            {details.metrics.map((metric, index) => (
              <div
                key={index}
                className="
                  glass rounded-2xl
                  border border-border
                  p-5 md:p-6
                  text-center
                  hover:border-primary/40
                  transition-colors
                "
              >
                <h3 className="
                  text-2xl md:text-3xl
                  font-bold text-primary
                  mb-2 break-words
                ">
                  {metric.value}
                </h3>

                <p className="text-sm text-muted-foreground">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        )}


        {/* ==================================
            PROJECT OVERVIEW
        ================================== */}

        <div className="
          glass rounded-2xl border border-border
          p-6 md:p-8 mb-8
        ">
          <SectionHeading
            icon={FileText}
            title="Project Overview"
          />

          <p className="
            text-muted-foreground
            leading-relaxed text-base md:text-lg
          ">
            {project.description}
          </p>
        </div>
          
          {details?.video?.src && (
  <ProjectVideo video={details.video} />
)}

        {/* ==================================
            PROBLEM AND SOLUTION
        ================================== */}

        {(details?.problem || details?.solution) && (
          <div className="grid md:grid-cols-2 gap-6 mb-8">

            {details?.problem && (
              <div className="
                glass rounded-2xl border border-border
                p-6 md:p-8
              ">
                <SectionHeading
                  icon={Target}
                  title="The Problem"
                />

                <p className="text-muted-foreground leading-relaxed">
                  {details.problem}
                </p>
              </div>
            )}

            {details?.solution && (
              <div className="
                glass rounded-2xl border border-border
                p-6 md:p-8
              ">
                <SectionHeading
                  icon={Lightbulb}
                  title="The Solution"
                />

                <p className="text-muted-foreground leading-relaxed">
                  {details.solution}
                </p>
              </div>
            )}
          </div>
        )}


        {/* ==================================
            KEY FEATURES
        ================================== */}

        {details?.features?.length > 0 && (
          <div className="
            glass rounded-2xl border border-border
            p-6 md:p-8 mb-8
          ">
            <SectionHeading
              icon={CheckCircle2}
              title="Key Features"
            />

            <div className="grid md:grid-cols-2 gap-4">

              {details.features.map((feature, index) => (
                <div
                  key={index}
                  className="
                    flex items-start gap-3
                    p-4 rounded-xl
                    bg-secondary/40
                    border border-border
                  "
                >
                  <CheckCircle2
                    size={18}
                    className="text-primary shrink-0 mt-0.5"
                  />

                  <span className="text-sm text-foreground leading-relaxed">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}


        {/* ==================================
            TECHNOLOGY STACK
        ================================== */}

        <div className="
          glass rounded-2xl border border-border
          p-6 md:p-8 mb-8
        ">
          <SectionHeading
            icon={Layers3}
            title="Technology Stack"
          />

          <div className="flex flex-wrap gap-3">

            {project.tags.map((tag) => (
              <Link
                key={tag}
                to={`/all-projects?technology=${encodeURIComponent(
                  tag
                )}`}
                className="
                  inline-flex items-center gap-2
                  px-4 py-2 rounded-full
                  bg-primary/10
                  border border-primary/20
                  text-sm text-primary
                  hover:bg-primary/20
                  hover:border-primary/50
                  transition-colors
                "
              >
                {tag}
                <ArrowUpRight size={14} />
              </Link>
            ))}
          </div>
        </div>


        {/* ==================================
            MY CONTRIBUTIONS
        ================================== */}

        {details?.contributions?.length > 0 && (
          <div className="
            glass rounded-2xl
            border border-primary/20
            p-6 md:p-8 mb-8
          ">
            <SectionHeading
              icon={UserRound}
              title="My Contributions"
            />

            <p className="text-muted-foreground mb-6">
              My individual responsibilities and contributions
              to this project.
            </p>

            <div className="space-y-4">

              {details.contributions.map(
                (contribution, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4"
                  >
                    <span className="
                      flex items-center justify-center
                      w-8 h-8 shrink-0 rounded-full
                      bg-primary/10
                      border border-primary/20
                      text-sm font-medium text-primary
                    ">
                      {index + 1}
                    </span>

                    <p className="
                      text-foreground leading-relaxed pt-1
                    ">
                      {contribution}
                    </p>
                  </div>
                )
              )}
            </div>
          </div>
        )}


        {/* ==================================
            PROJECT WORKFLOW
        ================================== */}

        {details?.workflow?.length > 0 && (
          <div className="
            glass rounded-2xl border border-border
            p-6 md:p-8 mb-8
          ">
            <SectionHeading
              icon={Workflow}
              title="Project Workflow"
            />

            <p className="text-muted-foreground mb-8">
              A high-level overview of the project's
              technical implementation.
            </p>

            <div className="max-w-xl mx-auto">

              {details.workflow.map((step, index) => (
                <div key={index}>

                  <div className="
                    flex items-center gap-4
                    p-4 md:p-5 rounded-xl
                    bg-secondary/50
                    border border-primary/20
                    hover:border-primary/50
                    transition-colors
                  ">
                    <span className="
                      flex items-center justify-center
                      w-10 h-10 shrink-0
                      rounded-xl bg-primary/10
                      text-primary font-semibold
                    ">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="
                      text-sm md:text-base
                      font-medium text-foreground
                    ">
                      {step}
                    </span>
                  </div>

                  {index < details.workflow.length - 1 && (
                    <div className="flex justify-center py-2">
                      <ArrowDown
                        size={22}
                        className="text-primary"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}


        {/* ==================================
            SCREENSHOT GALLERY
        ================================== */}

        {screenshots.length > 1 && (
          <div className="
            glass rounded-2xl border border-border
            p-6 md:p-8 mb-8
          ">
            <SectionHeading
              icon={Images}
              title="Project Gallery"
            />

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

              {screenshots.map((screenshot, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActiveScreenshot(index)}
                  aria-label={`Expand ${screenshot.caption}`}
                  className="
                    group text-left
                    rounded-xl overflow-hidden
                    border border-border
                    hover:border-primary/50
                    transition-colors
                  "
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={screenshot.src}
                      alt={screenshot.caption}
                      loading="lazy"
                      className="
                        w-full aspect-video
                        object-contain bg-background
                        transition-transform duration-500
                        group-hover:scale-105
                      "
                    />

                    <div className="
                      absolute bottom-3 right-3
                      p-2 rounded-lg
                      bg-background/80
                    ">
                      <Maximize2 size={16} />
                    </div>
                  </div>

                  <p className="
                    p-4 text-sm text-muted-foreground
                    group-hover:text-primary
                    transition-colors
                  ">
                    {screenshot.caption}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}


        {/* ==================================
            RELATED PROJECTS
        ================================== */}

        {relatedProjects.length > 0 && (
          <div className="mt-20">

            <SectionHeading
              icon={FolderGit2}
              title="Related Projects"
            />

            <p className="text-muted-foreground mb-8">
              Explore other projects with similar
              technologies or development areas.
            </p>

            <div className="
              grid md:grid-cols-2 lg:grid-cols-3 gap-6
            ">
              {relatedProjects.map((relatedProject, index) => (
                <ProjectCard
                  key={relatedProject.slug}
                  project={relatedProject}
                  index={index}
                />
              ))}
            </div>
          </div>
        )}


        {/* ==================================
            BOTTOM NAVIGATION
        ================================== */}

        <div className="flex justify-center mt-16">
          <Link
            to="/all-projects"
            className="
              inline-flex items-center gap-2
              px-6 py-3 rounded-full
              border border-primary/30
              text-primary
              hover:bg-primary/10
              transition-colors
            "
          >
            <ArrowLeft size={18} />
            Explore All Projects
          </Link>
        </div>

      </div>


      {/* ==================================
          SCREENSHOT MODAL
      ================================== */}

      {activeScreenshot !== null &&
        screenshots[activeScreenshot] && (
          <ScreenshotModal
            screenshots={screenshots}
            activeIndex={activeScreenshot}
            onClose={() => setActiveScreenshot(null)}
            onChange={setActiveScreenshot}
          />
        )}

    </section>
  );
};
