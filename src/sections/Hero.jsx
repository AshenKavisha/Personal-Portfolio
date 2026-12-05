
import { useMemo, useState } from "react";
import { Button } from "@/components/Button";

import {
  ArrowRight,
  ChevronDown,
  FileText,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
import { projects } from "@/data/projects";
import { skills as technicalSkills } from "@/data/skills";
import { CVModal } from "@/components/CVModal";

export const Hero = () => {

  // CV Modal State
  const [isCVModalOpen, setIsCVModalOpen] = useState(false);

  // Generate background dots once
  const dots = useMemo(
    () =>
      Array.from({ length: 30 }, () => ({
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        duration: 15 + Math.random() * 20,
        delay: `${Math.random() * 5}s`,
      })),
    []
  );

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">

      {/* =====================================
          BACKGROUND
          ===================================== */}

      <div className="absolute inset-0">

        <img
          src="/hero-bg.jpg"
          alt="Hero image"
          className="w-full h-full object-cover opacity-40"
        />

        <div className="
          absolute inset-0
          bg-gradient-to-b
          from-background/20
          via-background/80
          to-background
        " />

      </div>


      {/* =====================================
          ANIMATED GREEN DOTS
          ===================================== */}

      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        {dots.map((dot, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full opacity-60"
            style={{
              backgroundColor: "#20B2A6",
              left: dot.left,
              top: dot.top,
              animation: `slow-drift ${dot.duration}s ease-in-out infinite`,
              animationDelay: dot.delay,
            }}
          />
        ))}

      </div>


      {/* =====================================
          MAIN HERO CONTENT
          ===================================== */}

      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">

        <div className="grid lg:grid-cols-2 gap-12 items-center">


          {/* =====================================
              LEFT COLUMN - TEXT CONTENT
              ===================================== */}

          <div className="space-y-8">

            {/* Professional Badge */}

            <div className="animate-fade-in">

              <span className="
                inline-flex items-center gap-2
                px-4 py-2 rounded-full
                glass text-sm text-primary
              ">

                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />

                Data Science Undergraduate • Full-Stack Developer

              </span>

            </div>


            {/* Headline */}

            <div className="space-y-4">

              <h1 className="
                text-5xl md:text-6xl lg:text-7xl
                font-bold leading-tight
                animate-fade-in animation-delay-100
              ">

                Crafting{" "}

                <span className="text-primary glow-text">
                  digital
                </span>

                <br />

                experiences with

                <br />

                <span className="font-serif italic font-normal text-white">
                  precision.
                </span>

              </h1>

              <p className="
                text-lg text-muted-foreground max-w-lg
                animate-fade-in animation-delay-200
              ">

                Hi, I'm Ashen Kavisha — a third-year IT undergraduate at
                SLIIT specializing in Data Science, with hands-on experience
                in full-stack development, mobile apps, and machine learning.
                I build scalable, data-driven applications that solve real
                problems.

              </p>

            </div>


            {/* =====================================
                CALL TO ACTION BUTTONS
                ===================================== */}

            <div className="
              flex flex-wrap gap-4
              animate-fade-in animation-delay-300
            ">

              {/* Contact Button */}

              <Button
                as="a"
                href="#contact"
                size="lg"
              >

                Contact Me

                <ArrowRight className="w-5 h-5" />

              </Button>


              {/* View CV Button */}

              <AnimatedBorderButton
                type="button"
                onClick={() => setIsCVModalOpen(true)}
              >

                <FileText className="w-5 h-5" />

                View CV

              </AnimatedBorderButton>

            </div>


            {/* =====================================
                SOCIAL LINKS
                ===================================== */}

            <div className="
              flex items-center gap-4
              animate-fade-in animation-delay-400
            ">

              <span className="text-sm text-muted-foreground">
                Follow me:
              </span>

              {[
                {
                  icon: FaGithub,
                  href: "https://github.com/AshenKavisha",
                  label: "GitHub",
                },
                {
                  icon: FaLinkedin,
                  href: "https://linkedin.com/in/ashen-kavisha-lakshan",
                  label: "LinkedIn",
                },
              ].map((social, idx) => (

                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="
                    p-2 rounded-full glass
                    hover:bg-primary/10
                    hover:text-primary
                    transition-all duration-300
                  "
                >

                  <social.icon className="w-5 h-5" />

                </a>

              ))}

            </div>

          </div>


          {/* =====================================
              RIGHT COLUMN - PROFILE IMAGE
              ===================================== */}

          <div className="
            relative
            animate-fade-in animation-delay-300
          ">

            <div className="relative max-w-md mx-auto">

              {/* Background Glow */}

              <div className="
                absolute inset-0
                rounded-3xl
                bg-gradient-to-br
                from-primary/30
                via-transparent
                to-primary/10
                blur-2xl animate-pulse
              " />


              {/* Profile Image Container */}

              <div className="
                relative glass
                rounded-3xl p-2
                glow-border
              ">

                <img
                  src="/profile-photo.jpg"
                  alt="Ashen Kavisha"
                  className="
                    w-full aspect-[4/5]
                    object-cover rounded-2xl
                  "
                />


                {/* Availability Badge */}

                <div className="
                  absolute -bottom-4 -right-4
                  glass rounded-xl
                  px-4 py-3 animate-float
                ">

                  <div className="flex items-center gap-3">

                    <div className="
                      w-3 h-3 bg-green-500
                      rounded-full animate-pulse
                    " />

                    <span className="text-sm font-medium">
                      Available for work
                    </span>

                  </div>

                </div>


                {/* Project Statistics Badge */}

                <div className="
                  absolute -top-4 -left-4
                  glass rounded-xl px-4 py-3
                  animate-float animation-delay-500
                ">

                  <div className="text-2xl font-bold text-primary">

                    {projects.length}

                  </div>

                  <div className="text-xs text-muted-foreground">

                    Projects Built

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>


        {/* =====================================
            TECHNICAL SKILLS MARQUEE
            ===================================== */}

        <div className="
          mt-20
          animate-fade-in animation-delay-600
        ">

          <p className="
            text-sm text-muted-foreground
            mb-6 text-center
          ">

            Technologies I work with

          </p>


          <div className="relative overflow-hidden">


            {/* Left Gradient */}

            <div className="
              absolute left-0 top-0 bottom-0
              w-32 bg-gradient-to-r
              from-background to-transparent
              z-10 pointer-events-none
            " />


            {/* Right Gradient */}

            <div className="
              absolute right-0 top-0 bottom-0
              w-32 bg-gradient-to-l
              from-background to-transparent
              z-10 pointer-events-none
            " />


            {/* Animated Technologies */}

            <div className="flex animate-marquee">

              {[...technicalSkills, ...technicalSkills].map(
                (skill, idx) => (

                  <div
                    key={idx}
                    className="
                      group flex-shrink-0 px-8 py-4
                      flex flex-col items-center
                      justify-center gap-3
                    "
                  >

                    {/* Technology Logo */}

                    <img
                      src={skill.logo}
                      alt={`${skill.name} logo`}
                      draggable={false}
                      onError={(event) => {
                        event.currentTarget.style.visibility = "hidden";
                      }}
                      className={`
                        w-10 h-10 md:w-12 md:h-12
                        object-contain
                        opacity-70
                        group-hover:opacity-100
                        group-hover:scale-110
                        transition-all duration-300

                        ${
                          ["GitHub", "Express.js", "Next.js"].includes(
                            skill.name
                          )
                            ? "brightness-0 invert"
                            : ""
                        }
                      `}
                    />


                    {/* Technology Name */}

                    <span className="
                      text-sm md:text-base
                      font-semibold
                      text-muted-foreground
                      group-hover:text-primary
                      transition-colors duration-300
                      whitespace-nowrap
                    ">

                      {skill.name}

                    </span>

                  </div>

                )
              )}

            </div>

          </div>


          {/* Navigate to Technical Skills Section */}

          <a
            href="/#skills"
            className="
              flex flex-col items-center gap-1
              mx-auto mt-6
              text-muted-foreground
              hover:text-primary
              transition-colors
              group cursor-pointer
            "
          >

            <span className="text-xs uppercase tracking-wider">

              See all skills

            </span>

            <ChevronDown className="w-5 h-5 animate-bounce" />

          </a>

        </div>

      </div>


      {/* =====================================
          SCROLL TO ABOUT SECTION
          ===================================== */}

      <div className="
        absolute bottom-8 left-1/2
        -translate-x-1/2
        animate-fade-in animation-delay-800
      ">

        <button
          type="button"
          aria-label="Scroll to About Me"
          onClick={() =>
            document
              .querySelector("#about")
              ?.scrollIntoView({
                behavior: window.matchMedia(
                  "(prefers-reduced-motion: reduce)"
                ).matches
                  ? "instant"
                  : "smooth",
              })
          }
          className="
            flex flex-col items-center gap-2
            text-muted-foreground
            hover:text-primary
            transition-colors
            group cursor-pointer
          "
        >

          <span className="text-xs uppercase tracking-wider">

            Scroll to explore

          </span>

          <ChevronDown className="w-5 h-5 animate-bounce" />

        </button>

      </div>


      {/* =====================================
          CV PREVIEW MODAL
          ===================================== */}

      {isCVModalOpen && (

        <CVModal
          onClose={() => setIsCVModalOpen(false)}
        />

      )}

    </section>
  );
};
