
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowUp,
  ArrowUpRight,
  MapPin,
  Mail,
  FileText,
  Heart,
  Code2,
  ChevronRight,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

import { CVModal } from "@/components/CVModal";

import {
  footerInfo,
  footerNavigation,
  footerProjectCategories,
  footerSocialLinks,
  footerTechnologies,
} from "@/data/footer";


// ==========================================
// SOCIAL ICON MAPPING
// ==========================================

const socialIcons = {
  github: FaGithub,
  linkedin: FaLinkedin,
};


// ==========================================
// PROFESSIONAL FOOTER
// ==========================================

export const Footer = () => {

  const [isCVModalOpen, setIsCVModalOpen] =
    useState(false);


  // ==========================================
  // BACK TO TOP FUNCTION
  // ==========================================

  const scrollToTop = () => {

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: reducedMotion ? "instant" : "smooth",
    });

  };


  return (
    <footer className="
      relative overflow-hidden
      border-t border-border
      bg-background
    ">

      {/* Background Glow */}

      <div className="
        absolute bottom-0 left-1/2
        -translate-x-1/2
        w-[700px] h-[350px]
        bg-primary/5 blur-[120px]
        rounded-full pointer-events-none
      " />


      <div className="
        container mx-auto
        px-6 pt-16 pb-6
        relative z-10
      ">


        {/* =====================================
            COLLABORATION BANNER
            ===================================== */}

        <div className="
          relative overflow-hidden
          glass rounded-3xl
          border border-primary/20
          p-8 md:p-10
          mb-16
        ">

          <div className="
            absolute -right-20 -top-20
            w-64 h-64
            bg-primary/10 blur-[80px]
            rounded-full pointer-events-none
          " />

          <div className="
            relative flex flex-col
            md:flex-row
            items-start md:items-center
            justify-between gap-6
          ">

            <div className="space-y-3">

              <span className="
                text-xs font-semibold
                uppercase tracking-widest
                text-primary
              ">
                Let's work together
              </span>

              <h2 className="
                text-3xl md:text-4xl
                font-bold
              ">
                Have a project in{" "}
                <span className="text-primary glow-text">
                  mind?
                </span>
              </h2>

              <p className="
                text-muted-foreground
                max-w-xl
              ">
                Let's collaborate and build something
                meaningful together. I'm always interested
                in new ideas, challenges, and opportunities.
              </p>

            </div>

            <Link
              to="/#contact"
              className="
                inline-flex items-center
                justify-center gap-2
                px-6 py-4
                rounded-xl
                bg-primary text-background
                font-semibold whitespace-nowrap
                hover:brightness-110
                hover:-translate-y-1
                transition-all duration-300
              "
            >

              Let's Connect

              <ArrowUpRight className="w-5 h-5" />

            </Link>

          </div>

        </div>


        {/* =====================================
            MAIN FOOTER GRID
            ===================================== */}

        <div className="
          grid grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-4
          gap-10 lg:gap-8
          pb-12
        ">


          {/* =====================================
              COLUMN 1 - PERSONAL BRAND
              ===================================== */}

          <div className="space-y-5">

            <Link
              to="/"
              onClick={scrollToTop}
              className="
                inline-block
                text-3xl font-bold
                tracking-tight
              "
            >

              {footerInfo.brandName}

              <span className="text-primary">
                .
              </span>

            </Link>

            <p className="
              text-sm text-muted-foreground
              leading-relaxed
              max-w-xs
            ">
              {footerInfo.description}
            </p>


            {/* Availability Status */}

            <div className="
              inline-flex items-center gap-2
              px-3 py-2 rounded-full
              bg-surface
              border border-border
            ">

              <span
                className={`
                  w-2 h-2 rounded-full

                  ${
                    footerInfo.availableForWork
                      ? "bg-green-500 animate-pulse"
                      : "bg-muted-foreground"
                  }
                `}
              />

              <span className="
                text-xs text-muted-foreground
              ">

                {footerInfo.availableForWork
                  ? footerInfo.availabilityText
                  : "Currently unavailable"}

              </span>

            </div>


            {/* Social Links */}

            <div className="flex items-center gap-3">

              {footerSocialLinks.map((social) => {

                const Icon = socialIcons[social.icon];

                if (!Icon) return null;

                return (

                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="
                      w-11 h-11 rounded-xl
                      flex items-center justify-center
                      bg-surface border border-border
                      text-muted-foreground
                      hover:text-primary
                      hover:border-primary/50
                      hover:bg-primary/10
                      hover:-translate-y-1
                      transition-all duration-300
                    "
                  >

                    <Icon className="w-5 h-5" />

                  </a>

                );

              })}


              {/* Contact Icon */}

              <Link
                to="/#contact"
                aria-label="Contact me"
                title="Contact me"
                className="
                  w-11 h-11 rounded-xl
                  flex items-center justify-center
                  bg-surface border border-border
                  text-muted-foreground
                  hover:text-primary
                  hover:border-primary/50
                  hover:bg-primary/10
                  hover:-translate-y-1
                  transition-all duration-300
                "
              >

                <Mail className="w-5 h-5" />

              </Link>

            </div>

          </div>


          {/* =====================================
              COLUMN 2 - QUICK NAVIGATION
              ===================================== */}

          <div>

            <h3 className="
              text-base font-semibold mb-5
            ">
              Quick Navigation
            </h3>

            <ul className="space-y-3">

              {footerNavigation.map((item) => (

                <li key={item.label}>

                  <Link
                    to={item.to}
                    className="
                      group inline-flex
                      items-center gap-2
                      text-sm text-muted-foreground
                      hover:text-primary
                      transition-colors duration-300
                    "
                  >

                    <ChevronRight className="
                      w-3.5 h-3.5
                      text-primary/60
                      group-hover:text-primary
                      group-hover:translate-x-1
                      transition-all duration-300
                    " />

                    {item.label}

                  </Link>

                </li>

              ))}

            </ul>

          </div>


          {/* =====================================
              COLUMN 3 - EXPLORE PROJECTS
              ===================================== */}

          <div>

            <h3 className="
              text-base font-semibold mb-5
            ">
              Explore My Work
            </h3>

            <ul className="space-y-3">

              {footerProjectCategories.map((item) => (

                <li key={item.category}>

                  <Link
                    to={`/all-projects?category=${encodeURIComponent(
                      item.category
                    )}`}
                    className="
                      group inline-flex
                      items-center gap-2
                      text-sm text-muted-foreground
                      hover:text-primary
                      transition-colors duration-300
                    "
                  >

                    <ChevronRight className="
                      w-3.5 h-3.5
                      text-primary/60
                      group-hover:text-primary
                      group-hover:translate-x-1
                      transition-all duration-300
                    " />

                    {item.label}

                  </Link>

                </li>

              ))}


              {/* Creative Projects */}

              <li>

                <Link
                  to="/#side-quests"
                  className="
                    group inline-flex
                    items-center gap-2
                    text-sm text-muted-foreground
                    hover:text-primary
                    transition-colors duration-300
                  "
                >

                  <ChevronRight className="
                    w-3.5 h-3.5
                    text-primary/60
                    group-hover:text-primary
                    group-hover:translate-x-1
                    transition-all duration-300
                  " />

                  Creative Projects

                </Link>

              </li>

            </ul>

          </div>


          {/* =====================================
              COLUMN 4 - CONTACT AND CV
              ===================================== */}

          <div>

            <h3 className="
              text-base font-semibold mb-5
            ">
              Get in Touch
            </h3>

            <div className="space-y-4">


              {/* Location */}

              <div className="
                flex items-center gap-3
                text-sm text-muted-foreground
              ">

                <MapPin className="
                  w-4 h-4 text-primary shrink-0
                " />

                {footerInfo.location}

              </div>


              {/* Contact Link */}

              <Link
                to="/#contact"
                className="
                  flex items-center gap-3
                  text-sm text-muted-foreground
                  hover:text-primary
                  transition-colors duration-300
                "
              >

                <Mail className="
                  w-4 h-4 text-primary shrink-0
                " />

                Send me a message

              </Link>


              {/* CV Preview Button */}

              <button
                type="button"
                onClick={() => setIsCVModalOpen(true)}
                className="
                  w-full inline-flex
                  items-center justify-center
                  gap-2 px-4 py-3
                  rounded-xl
                  border border-primary/30
                  bg-primary/5
                  text-primary
                  text-sm font-medium
                  hover:bg-primary/10
                  hover:border-primary
                  transition-all duration-300
                "
              >

                <FileText className="w-4 h-4" />

                View My CV

                <ArrowUpRight className="w-4 h-4" />

              </button>

              <p className="
                text-xs text-muted-foreground
                leading-relaxed
              ">
                Explore my professional experience,
                academic background and technical skills.
              </p>

            </div>

          </div>

        </div>


        {/* =====================================
            BUILT WITH TECHNOLOGIES
            ===================================== */}

        <div className="
          border-y border-border
          py-6
          flex flex-wrap
          items-center justify-center
          gap-x-4 gap-y-3
        ">

          <div className="
            flex items-center gap-2
            text-xs text-muted-foreground
          ">

            <Code2 className="w-4 h-4 text-primary" />

            Built with

          </div>


          {footerTechnologies.map((technology) => (

            <a
              key={technology.name}
              href={technology.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: technology.color,
              }}
              className="
                px-3 py-1.5
                rounded-lg
                bg-surface
                border border-border
                text-xs font-medium
                hover:border-primary/40
                hover:-translate-y-0.5
                transition-all duration-300
              "
            >

              {technology.name}

            </a>

          ))}


          <div className="
            flex items-center gap-1.5
            text-xs text-muted-foreground
          ">

            and

            <Heart className="
              w-4 h-4
              text-red-400 fill-red-400
            " />

          </div>

        </div>


        {/* =====================================
            COPYRIGHT AND BACK TO TOP
            ===================================== */}

        <div className="
          flex flex-col sm:flex-row
          items-center justify-between
          gap-5 pt-6
        ">

          <div className="
            text-center sm:text-left
            space-y-1
          ">

            <p className="
              text-xs text-muted-foreground
            ">

              © {footerInfo.copyrightYear}{" "}
              {footerInfo.name}. All rights reserved.

            </p>

            <p className="
              text-xs text-muted-foreground
            ">

              Designed & developed by{" "}

              <span className="text-primary">

                {footerInfo.name}

              </span>

              .

            </p>

          </div>


          {/* Back To Top Button */}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
            className="
              group inline-flex
              items-center gap-2
              px-4 py-3 rounded-xl
              bg-surface
              border border-primary/20
              text-primary
              text-xs font-medium
              hover:bg-primary/10
              hover:border-primary
              transition-all duration-300
            "
          >

            Back to top

            <ArrowUp className="
              w-4 h-4
              group-hover:-translate-y-1
              transition-transform duration-300
            " />

          </button>

        </div>

      </div>


      {/* =====================================
          REUSABLE CV PREVIEW MODAL
          ===================================== */}

      {isCVModalOpen && (

        <CVModal
          onClose={() => setIsCVModalOpen(false)}
        />

      )}

    </footer>
  );
};
