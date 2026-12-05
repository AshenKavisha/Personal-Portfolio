
import { useEffect, useRef, useState } from "react";

import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Image as ImageIcon,
  Film,
  Maximize2,
} from "lucide-react";

import "@/styles/sideQuests.css";


// ==========================================
// SIDE QUESTS 3D CAROUSEL
// ==========================================

export const SideQuestCarousel = ({
  quests = [],
  onSelect,
  isModalOpen = false,
}) => {

  const ringRef = useRef(null);
  const stageRef = useRef(null);

  const rotationRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);

  const [isPlaying, setIsPlaying] = useState(
    () =>
      !window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
  );

  const [isHovered, setIsHovered] = useState(false);

  const [isFocused, setIsFocused] = useState(false);

  const [isVisible, setIsVisible] = useState(false);

  const quantity = quests.length;

  const angleStep = quantity > 0
    ? 360 / quantity
    : 360;

  // Degrees per second
  // 18 degrees = one full rotation in 20 seconds
  const rotationSpeed = 18;


  // ==========================================
  // UPDATE CAROUSEL ROTATION
  // ==========================================

  const updateRotation = (rotation) => {

    rotationRef.current = rotation;

    ringRef.current?.style.setProperty(
      "--sq-rotation",
      `${rotation}deg`
    );

    if (quantity > 0) {

      const normalizedIndex =
        Math.round(-rotation / angleStep);

      const nextIndex =
        ((normalizedIndex % quantity) + quantity)
        % quantity;

      setActiveIndex(nextIndex);
    }
  };


  // ==========================================
  // DETECT WHEN CAROUSEL IS VISIBLE
  // ==========================================

  useEffect(() => {

    const stage = stageRef.current;

    if (!stage) return;

    if (!("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.1,
      }
    );

    observer.observe(stage);

    return () => observer.disconnect();

  }, [quantity]);


  // ==========================================
  // AUTOMATIC ROTATION
  // ==========================================

  useEffect(() => {

    if (
      !isPlaying ||
      isHovered ||
      isFocused ||
      isModalOpen ||
      !isVisible ||
      quantity <= 1
    ) {
      return;
    }

    let animationFrame;
    let previousTime = null;

    const animate = (currentTime) => {

      if (previousTime !== null) {

        const deltaTime = Math.min(
          (currentTime - previousTime) / 1000,
          0.05
        );

        const nextRotation =
          rotationRef.current -
          rotationSpeed * deltaTime;

        rotationRef.current = nextRotation;

        ringRef.current?.style.setProperty(
          "--sq-rotation",
          `${nextRotation}deg`
        );

        const normalizedIndex =
          Math.round(-nextRotation / angleStep);

        const nextIndex =
          ((normalizedIndex % quantity) + quantity)
          % quantity;

        setActiveIndex(nextIndex);
      }

      previousTime = currentTime;

      animationFrame =
        requestAnimationFrame(animate);
    };

    animationFrame =
      requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
    };

  }, [
    isPlaying,
    isHovered,
    isFocused,
    isModalOpen,
    isVisible,
    quantity,
    angleStep,
  ]);


  // ==========================================
  // RESET WHEN PROJECT COUNT CHANGES
  // ==========================================

  useEffect(() => {

    rotationRef.current = 0;

    ringRef.current?.style.setProperty(
      "--sq-rotation",
      "0deg"
    );

    setActiveIndex(0);

  }, [quantity]);


  // ==========================================
  // MANUAL NAVIGATION
  // ==========================================

  const goToProject = (index) => {

    if (quantity <= 1) return;

    setIsPlaying(false);

    const currentRotation =
      rotationRef.current;

    const targetRotation =
      -index * angleStep;

    // Find the shortest rotation direction
    const difference =
      (
        (
          (targetRotation - currentRotation + 180)
          % 360
        ) + 360
      ) % 360 - 180;

    updateRotation(
      currentRotation + difference
    );
  };


  const handlePrevious = () => {

    const previousIndex =
      (activeIndex - 1 + quantity) % quantity;

    goToProject(previousIndex);
  };


  const handleNext = () => {

    const nextIndex =
      (activeIndex + 1) % quantity;

    goToProject(nextIndex);
  };


  // ==========================================
  // PAUSE / RESUME
  // ==========================================

  const toggleRotation = () => {
    setIsPlaying((previous) => !previous);
  };


  // ==========================================
  // OPEN PROJECT PREVIEW
  // ==========================================

  const handleSelect = (quest, index) => {

    goToProject(index);

    setIsPlaying(false);

    onSelect?.(quest);
  };


  // ==========================================
  // KEYBOARD NAVIGATION
  // ==========================================

  const handleKeyDown = (event) => {

    if (event.key === "ArrowLeft") {

      event.preventDefault();

      handlePrevious();
    }

    if (event.key === "ArrowRight") {

      event.preventDefault();

      handleNext();
    }
  };


  // ==========================================
  // EMPTY STATE
  // ==========================================

  if (quantity === 0) {

    return (
      <div className="glass rounded-2xl p-12 text-center">

        <ImageIcon className="w-12 h-12 text-primary mx-auto mb-4" />

        <h3 className="text-xl font-semibold mb-2">
          Creative projects coming soon
        </h3>

        <p className="text-muted-foreground">
          New artwork and creative experiments
          will appear here.
        </p>

      </div>
    );
  }


  // ==========================================
  // CAROUSEL INTERFACE
  // ==========================================

  return (
    <div
      className="sq-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured creative projects"
      onKeyDown={handleKeyDown}
      style={{
        "--sq-quantity": quantity,
      }}
    >

      {/* 3D Stage */}
      <div
        ref={stageRef}
        className="sq-stage"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocusCapture={() => setIsFocused(true)}
        onBlurCapture={(event) => {
          if (
            !event.currentTarget.contains(
              event.relatedTarget
            )
          ) {
            setIsFocused(false);
          }
        }}
      >

        {/* Ambient Background Glow */}
        <div className="sq-glow" />


        {/* Background Typography */}
        <div
          className="sq-background-text"
          aria-hidden="true"
        >
          CREATE.
        </div>


        {/* Rotating Ring */}
        <div
          ref={ringRef}
          className="sq-ring"
        >

          {quests.map((quest, index) => {

            const isVideo =
              quest.type === "video";

            const MediaIcon =
              isVideo ? Film : ImageIcon;

            const PreviewIcon =
              isVideo ? Play : Maximize2;

            return (
              <div
                key={quest.id}
                className="sq-item"
                style={{
                  "--sq-position": index + 1,
                }}
              >

                <button
                  type="button"
                  className={`
                    sq-card
                    ${isVideo ? "sq-card--video" : ""}
                  `}
                  onClick={() =>
                    handleSelect(quest, index)
                  }
                  tabIndex={
                    index === activeIndex ? 0 : -1
                  }
                  aria-label={`Preview ${quest.title}`}
                >

                  {/* Artwork / Video Thumbnail */}
                  <img
                    src={quest.thumbnail}
                    alt={quest.title}
                    className="sq-card-media"
                    draggable={false}
                  />


                  {/* Gradient Overlay */}
                  <div className="sq-card-overlay" />


                  {/* Media Type Badge */}
                  <span className="sq-type-badge">

                    <MediaIcon className="w-3 h-3" />

                    {isVideo ? "Video" : "Artwork"}

                  </span>


                  {/* Preview Icon */}
                  <div className="sq-preview-icon">

                    <PreviewIcon className="w-5 h-5" />

                  </div>


                  {/* Project Information */}
                  <div className="sq-card-info">

                    <span className="sq-card-category">
                      {quest.category}
                    </span>

                    <h3 className="sq-card-title">
                      {quest.title}
                    </h3>

                    <span className="sq-card-tools">
                      {quest.tools?.join(" · ")}
                    </span>

                  </div>

                </button>

              </div>
            );
          })}

        </div>

      </div>


      {/* =====================================
          CAROUSEL CONTROLS
          ===================================== */}

      <div className="sq-controls">

        {/* Previous Project */}
        <button
          type="button"
          className="sq-control-button"
          onClick={handlePrevious}
          disabled={quantity <= 1}
          aria-label="Previous creative project"
          title="Previous project"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>


        {/* Pause / Resume Rotation */}
        <button
          type="button"
          className="sq-control-button"
          onClick={toggleRotation}
          disabled={quantity <= 1}
          aria-label={
            isPlaying
              ? "Pause carousel rotation"
              : "Resume carousel rotation"
          }
        >

          {isPlaying ? (
            <>
              <Pause className="w-4 h-4" />
              Pause
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              Rotate
            </>
          )}

        </button>


        {/* Next Project */}
        <button
          type="button"
          className="sq-control-button"
          onClick={handleNext}
          disabled={quantity <= 1}
          aria-label="Next creative project"
          title="Next project"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

      </div>


      {/* =====================================
          PROJECT INDICATORS
          ===================================== */}

      <div className="sq-indicators">

        {quests.map((quest, index) => (

          <button
            key={quest.id}
            type="button"
            className={`
              sq-indicator
              ${activeIndex === index ? "active" : ""}
            `}
            onClick={() => goToProject(index)}
            aria-label={`Show ${quest.title}`}
            aria-current={
              activeIndex === index
                ? "true"
                : undefined
            }
            title={quest.title}
          />

        ))}

      </div>


      {/* Carousel Hint */}
      <p className="
        text-center
        text-xs sm:text-sm
        text-muted-foreground
        mt-5
      ">
        Select a creative project to explore
      </p>

    </div>
  );
};
