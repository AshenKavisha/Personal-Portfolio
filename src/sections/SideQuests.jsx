
import { useState } from "react";

import {
  Palette,
  Image as ImageIcon,
  Film,
  Layers3,
  Sparkles,
} from "lucide-react";

import {
  sideQuests,
  sideQuestCategories,
} from "@/data/sideQuests";

import { SideQuestCarousel } from "@/components/SideQuestCarousel";
import { SideQuestModal } from "@/components/SideQuestModal";


// ==========================================
// SIDE QUESTS SECTION
// ==========================================

export const SideQuests = () => {

  const [activeCategory, setActiveCategory] =
    useState("All");

  const [selectedQuest, setSelectedQuest] =
    useState(null);


  // ==========================================
  // DYNAMIC STATISTICS
  // ==========================================

  const totalProjects = sideQuests.length;

  const totalImages = sideQuests.reduce(
    (total, quest) =>
      total +
      quest.media.filter(
        (item) => item.type === "image"
      ).length,
    0
  );

  const totalVideos = sideQuests.reduce(
    (total, quest) =>
      total +
      quest.media.filter(
        (item) => item.type === "video"
      ).length,
    0
  );

  const totalCategories =
    sideQuestCategories.length - 1;


  // ==========================================
  // FILTER CREATIVE PROJECTS
  // ==========================================

  const filteredQuests =
    activeCategory === "All"
      ? sideQuests
      : sideQuests.filter(
          (quest) =>
            quest.category === activeCategory
        );


  // ==========================================
  // STATISTICS CONFIGURATION
  // ==========================================

  const statistics = [
    {
      icon: Palette,
      value: totalProjects,
      label: "Creative Projects",
    },
    {
      icon: ImageIcon,
      value: totalImages,
      label: "Artwork Images",
    },
    {
      icon: Layers3,
      value: totalCategories,
      label: "Categories",
    },
  ];

  // Show video statistics only after adding videos
  if (totalVideos > 0) {

    statistics.push({
      icon: Film,
      value: totalVideos,
      label: "Video Projects",
    });

  }


  // ==========================================
  // SECTION INTERFACE
  // ==========================================

  return (
    <section
      id="side-quests"
      className="
        relative py-24
        overflow-hidden
        scroll-mt-24
      "
    >

      {/* Background Effects */}
      <div className="
        absolute top-0 right-0
        w-96 h-96
        bg-primary/5
        rounded-full blur-3xl
        pointer-events-none
      " />

      <div className="
        absolute bottom-0 left-0
        w-96 h-96
        bg-primary/5
        rounded-full blur-3xl
        pointer-events-none
      " />


      <div className="
        container mx-auto
        px-4 sm:px-6
        relative z-10
      ">


        {/* =====================================
            SECTION HEADING
            ===================================== */}

        <div className="
          text-center
          max-w-3xl mx-auto
          mb-12
        ">

          <span className="
            inline-flex items-center gap-2
            text-primary text-sm
            font-medium uppercase
            tracking-widest
            mb-4
          ">

            <Sparkles className="w-4 h-4" />

            Beyond the Code

          </span>


          <h2 className="
            text-4xl sm:text-5xl
            md:text-6xl
            font-bold mb-6
          ">

            Side{" "}

            <span className="text-primary">
              Quests.
            </span>

          </h2>


          <p className="
            text-muted-foreground
            text-base sm:text-lg
            leading-relaxed
          ">

            Not everything I create begins with
            a line of code. This is a collection
            of my creative experiments, visual
            designs, and personal projects —
            exploring the space where technology,
            art, and imagination meet.

          </p>

        </div>


        {/* =====================================
            CREATIVE PROJECT STATISTICS
            ===================================== */}

        <div
          className={`
            grid gap-4
            max-w-4xl mx-auto
            mb-12

            ${
              totalVideos > 0
                ? "grid-cols-2 md:grid-cols-4"
                : "grid-cols-3"
            }
          `}
        >

          {statistics.map((stat) => {

            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="
                  glass rounded-2xl
                  border border-border/50
                  p-3 sm:p-6
                  text-center
                  hover:border-primary/40
                  transition-all duration-300
                "
              >

                <Icon className="
                  w-5 h-5 sm:w-6 sm:h-6
                  text-primary
                  mx-auto mb-3
                " />

                <div className="
                  text-2xl sm:text-4xl
                  font-bold text-primary
                  mb-2
                ">
                  {stat.value}
                </div>

                <p className="
                  text-[10px] sm:text-sm
                  text-muted-foreground
                ">
                  {stat.label}
                </p>

              </div>
            );
          })}

        </div>


        {/* =====================================
            CATEGORY FILTERS
            ===================================== */}

        <div className="
          flex flex-wrap
          items-center justify-center
          gap-3 mb-6
        ">

          {sideQuestCategories.map((category) => (

            <button
              key={category}
              type="button"
              onClick={() =>
                setActiveCategory(category)
              }
              aria-pressed={
                activeCategory === category
              }
              className={`
                px-4 py-2
                sm:px-5 sm:py-2.5
                rounded-full
                text-xs sm:text-sm
                font-medium
                border
                focus-visible:ring-2
                focus-visible:ring-primary
                transition-all duration-300

                ${
                  activeCategory === category
                    ? `
                      bg-primary/15
                      border-primary
                      text-primary
                    `
                    : `
                      glass
                      border-border/50
                      text-muted-foreground
                      hover:text-primary
                      hover:border-primary/40
                    `
                }
              `}
            >

              {category}

            </button>

          ))}

        </div>


        {/* Filtered Project Count */}
        <p
          aria-live="polite"
          className="
            text-center text-xs
            text-muted-foreground
            mb-2
          "
        >

          Showing{" "}

          <span className="text-primary font-medium">
            {filteredQuests.length}
          </span>

          {" "}of {totalProjects} creative projects

        </p>


        {/* =====================================
            3D ROTATING CAROUSEL
            ===================================== */}

        <SideQuestCarousel
          key={activeCategory}
          quests={filteredQuests}
          onSelect={setSelectedQuest}
          isModalOpen={Boolean(selectedQuest)}
        />


        {/* =====================================
            SECTION CLOSING MESSAGE
            ===================================== */}

        <div className="
          max-w-xl mx-auto
          text-center mt-12
        ">

          <div className="
            w-12 h-px
            bg-primary/50
            mx-auto mb-6
          " />

          <p className="
            text-sm sm:text-base
            text-muted-foreground
            italic leading-relaxed
          ">

            "Creativity is another way of
            solving problems — just with
            a different set of tools."

          </p>

          <span className="
            inline-flex items-center gap-2
            mt-5 text-xs text-primary
          ">

            <span className="
              w-2 h-2 rounded-full
              bg-primary animate-pulse
              motion-reduce:animate-none
            " />

            Always creating. Always exploring.

          </span>

        </div>

      </div>


      {/* =====================================
          MEDIA PREVIEW MODAL
          ===================================== */}

      {selectedQuest && (

        <SideQuestModal
          key={selectedQuest.id}
          quest={selectedQuest}
          onClose={() =>
            setSelectedQuest(null)
          }
        />

      )}

    </section>
  );
};
