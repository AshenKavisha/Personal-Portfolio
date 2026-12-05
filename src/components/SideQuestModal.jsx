
import { useEffect, useRef, useState } from "react";

import {
  X,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Film,
  Layers3,
  Palette,
} from "lucide-react";


// ==========================================
// SIDE QUEST MEDIA PREVIEW MODAL
// ==========================================

export const SideQuestModal = ({
  quest,
  onClose,
}) => {

  const dialogRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);

  const media = quest?.media || [];

  const mediaCount = media.length;

  const currentMedia = media[activeIndex];


  // ==========================================
  // OPEN MODAL AND LOCK BACKGROUND SCROLL
  // ==========================================

  useEffect(() => {

    const dialog = dialogRef.current;

    if (!dialog || !quest) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    if (!dialog.open) {
      dialog.showModal();
    }

    return () => {

      document.body.style.overflow =
        previousOverflow;

      if (dialog.open) {
        dialog.close();
      }
    };

  }, [quest]);


  // ==========================================
  // RESET MEDIA INDEX
  // ==========================================

  useEffect(() => {

    setActiveIndex(0);

  }, [quest]);


  // ==========================================
  // MEDIA NAVIGATION
  // ==========================================

  const handlePrevious = () => {

    if (mediaCount <= 1) return;

    setActiveIndex((previous) =>
      (previous - 1 + mediaCount) % mediaCount
    );
  };


  const handleNext = () => {

    if (mediaCount <= 1) return;

    setActiveIndex((previous) =>
      (previous + 1) % mediaCount
    );
  };


  // ==========================================
  // KEYBOARD NAVIGATION
  // ==========================================

  const handleKeyDown = (event) => {

    // Preserve native video keyboard controls
    if (event.target.tagName === "VIDEO") return;

    if (mediaCount <= 1) return;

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

  if (!quest) return null;


  // ==========================================
  // MODAL INTERFACE
  // ==========================================

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="sq-modal-title"
      className="
        fixed inset-0 m-auto
        w-[calc(100%-24px)]
        max-w-5xl
        max-h-[90dvh]
        overflow-y-auto
        rounded-2xl
        border border-primary/20
        bg-card text-foreground
        p-0
        shadow-2xl
        backdrop:bg-black/85
        backdrop:backdrop-blur-md
      "
      onCancel={(event) => {

        event.preventDefault();

        onClose();
      }}
      onClick={(event) => {

        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      onKeyDown={handleKeyDown}
    >

      <div className="flex flex-col">


        {/* =====================================
            MODAL HEADER
            ===================================== */}

        <div className="
          flex items-start justify-between
          gap-4 p-5 sm:p-6
          border-b border-border
        ">

          <div>

            <span className="
              inline-flex items-center gap-2
              text-primary text-xs
              font-medium uppercase
              tracking-wider mb-2
            ">

              <Palette className="w-4 h-4" />

              {quest.category}

            </span>

            <h2
              id="sq-modal-title"
              className="text-xl sm:text-2xl font-bold"
            >
              {quest.title}
            </h2>

            <p className="
              text-sm text-muted-foreground
              mt-1
            ">
              Creative project
            </p>

          </div>


          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            autoFocus
            className="
              shrink-0 p-2.5 rounded-xl
              bg-surface border border-border
              text-muted-foreground
              hover:text-primary
              hover:border-primary/50
              focus-visible:ring-2
              focus-visible:ring-primary
              transition-all
            "
          >
            <X className="w-5 h-5" />
          </button>

        </div>


        {/* =====================================
            MAIN MEDIA VIEWER
            ===================================== */}

        <div className="p-3 sm:p-6">

          <div className="
            relative flex items-center
            justify-center
            min-h-[220px]
            bg-background
            rounded-xl overflow-hidden
            border border-border
          ">

            {/* Image Preview */}
            {currentMedia?.type === "image" && (

              <img
                key={currentMedia.src}
                src={currentMedia.src}
                alt={
                  currentMedia.caption ||
                  quest.title
                }
                draggable={false}
                className="
                  w-full
                  max-h-[60dvh]
                  object-contain
                  select-none
                "
              />

            )}


            {/* Future Video Preview */}
            {currentMedia?.type === "video" && (

              <video
                key={currentMedia.src}
                src={currentMedia.src}
                poster={quest.thumbnail}
                controls
                playsInline
                preload="metadata"
                className="
                  w-full
                  max-h-[60dvh]
                  object-contain
                  bg-black
                "
              >
                Your browser does not support
                video playback.
              </video>

            )}


            {/* Missing Media */}
            {!currentMedia && (

              <div className="
                flex flex-col items-center
                justify-center p-12
                text-muted-foreground
              ">

                <ImageIcon className="w-12 h-12 mb-3" />

                <p>Media is currently unavailable.</p>

              </div>

            )}


            {/* Previous Media */}
            {mediaCount > 1 && (

              <button
                type="button"
                onClick={handlePrevious}
                aria-label="Previous media"
                className="
                  absolute left-2 sm:left-4
                  top-1/2 -translate-y-1/2
                  p-2 sm:p-3 rounded-full
                  bg-background/80
                  backdrop-blur-md
                  border border-primary/30
                  text-primary
                  hover:bg-primary
                  hover:text-background
                  focus-visible:ring-2
                  focus-visible:ring-primary
                  transition-all
                "
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

            )}


            {/* Next Media */}
            {mediaCount > 1 && (

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next media"
                className="
                  absolute right-2 sm:right-4
                  top-1/2 -translate-y-1/2
                  p-2 sm:p-3 rounded-full
                  bg-background/80
                  backdrop-blur-md
                  border border-primary/30
                  text-primary
                  hover:bg-primary
                  hover:text-background
                  focus-visible:ring-2
                  focus-visible:ring-primary
                  transition-all
                "
              >
                <ChevronRight className="w-5 h-5" />
              </button>

            )}

          </div>


          {/* Media Caption and Counter */}
          <div className="
            flex items-center justify-between
            gap-3 mt-3
          " aria-live="polite">

            <p className="
              text-sm text-muted-foreground
            ">
              {currentMedia?.caption}
            </p>

            {mediaCount > 0 && (

              <span className="
                shrink-0 text-xs
                text-primary
                bg-primary/10
                px-3 py-1.5
                rounded-full
              ">
                {activeIndex + 1} / {mediaCount}
              </span>

            )}

          </div>


          {/* =====================================
              MEDIA THUMBNAILS
              ===================================== */}

          {mediaCount > 1 && (

            <div className="
              flex justify-center flex-wrap
              gap-3 mt-5
            ">

              {media.map((item, index) => (

                <button
                  key={`${item.src}-${index}`}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`View media ${index + 1}`}
                  aria-pressed={activeIndex === index}
                  className={`
                    relative w-20 h-16
                    sm:w-28 sm:h-20
                    rounded-lg overflow-hidden
                    border-2
                    focus-visible:ring-2
                    focus-visible:ring-primary
                    transition-all duration-300

                    ${
                      activeIndex === index
                        ? "border-primary opacity-100"
                        : "border-border opacity-50 hover:opacity-100"
                    }
                  `}
                >

                  {item.type === "image" ? (

                    <img
                      src={item.src}
                      alt={item.caption || quest.title}
                      className="
                        w-full h-full object-cover
                      "
                      draggable={false}
                    />

                  ) : (

                    <div className="
                      w-full h-full
                      flex items-center justify-center
                      bg-surface text-primary
                    ">
                      <Film className="w-6 h-6" />
                    </div>

                  )}

                </button>

              ))}

            </div>

          )}

        </div>


        {/* =====================================
            PROJECT DESCRIPTION
            ===================================== */}

        <div className="
          px-5 pb-6 sm:px-6
          space-y-5
        ">

          <div>

            <h3 className="
              text-sm font-semibold
              mb-2
            ">
              About this project
            </h3>

            <p className="
              text-sm text-muted-foreground
              leading-relaxed
            ">
              {quest.description}
            </p>

          </div>


          {/* Tools Used */}
          {quest.tools?.length > 0 && (

            <div>

              <h3 className="
                text-sm font-semibold
                mb-3
              ">
                Tools used
              </h3>

              <div className="flex flex-wrap gap-2">

                {quest.tools.map((tool) => (

                  <span
                    key={tool}
                    className="
                      px-3 py-1.5
                      rounded-full
                      bg-primary/10
                      border border-primary/20
                      text-primary
                      text-xs font-medium
                    "
                  >
                    {tool}
                  </span>

                ))}

              </div>

            </div>

          )}

        </div>


        {/* =====================================
            MODAL FOOTER
            ===================================== */}

        <div className="
          flex items-center justify-between
          gap-4 p-5 sm:p-6
          border-t border-border
        ">

          <span className="
            inline-flex items-center gap-2
            text-xs text-muted-foreground
          ">

            <Layers3 className="w-4 h-4" />

            {mediaCount} media {mediaCount === 1
              ? "item"
              : "items"}

          </span>

          <button
            type="button"
            onClick={onClose}
            className="
              px-5 py-2.5 rounded-xl
              bg-primary/10
              border border-primary/30
              text-primary
              text-sm font-medium
              hover:bg-primary
              hover:text-background
              focus-visible:ring-2
              focus-visible:ring-primary
              transition-all
            "
          >
            Close Preview
          </button>

        </div>

      </div>

    </dialog>
  );
};
