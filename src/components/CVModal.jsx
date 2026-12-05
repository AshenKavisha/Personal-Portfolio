
import { useEffect, useRef, useState } from "react";

import {
  X,
  FileText,
  Download,
  ExternalLink,
  Maximize2,
  Minimize2,
  CalendarDays,
  Info,
} from "lucide-react";

import { cv } from "@/data/cv";


// ==========================================
// CV PREVIEW MODAL
// ==========================================

export const CVModal = ({ onClose }) => {

  const dialogRef = useRef(null);

  const [isExpanded, setIsExpanded] =
    useState(false);


  // ==========================================
  // OPEN MODAL AND LOCK BACKGROUND SCROLL
  // ==========================================

  useEffect(() => {

    const dialog = dialogRef.current;

    if (!dialog) return;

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

  }, []);


  // ==========================================
  // TOGGLE EXPANDED VIEW
  // ==========================================

  const toggleExpanded = () => {

    setIsExpanded((previous) => !previous);

  };


  // ==========================================
  // MODAL INTERFACE
  // ==========================================

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cv-modal-title"
      onCancel={(event) => {

        event.preventDefault();

        onClose();
      }}
      onClick={(event) => {

        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className={`
        fixed inset-0 m-auto
        overflow-hidden
        rounded-2xl
        border border-primary/20
        bg-card text-foreground
        p-0 shadow-2xl
        backdrop:bg-black/85
        backdrop:backdrop-blur-md

        ${
          isExpanded
            ? "w-[98vw] max-w-none h-[96dvh] max-h-none"
            : "w-[94vw] max-w-5xl h-[88dvh] max-h-[90dvh]"
        }
      `}
    >

      <div className="
        flex flex-col
        w-full h-full
        min-h-0
      ">


        {/* =====================================
            MODAL HEADER
            ===================================== */}

        <div className="
          flex items-start justify-between
          gap-3 p-4 sm:p-6
          border-b border-border
          shrink-0
        ">

          <div className="
            flex items-center
            gap-3 sm:gap-4
            min-w-0
          ">

            {/* CV Icon */}
            <div className="
              w-11 h-11
              sm:w-14 sm:h-14
              shrink-0
              rounded-xl
              bg-primary/10
              border border-primary/20
              flex items-center justify-center
            ">

              <FileText className="
                w-6 h-6 sm:w-7 sm:h-7
                text-primary
              " />

            </div>


            {/* CV Information */}
            <div className="min-w-0">

              <h2
                id="cv-modal-title"
                className="
                  text-lg sm:text-2xl
                  font-bold
                "
              >
                {cv.title}
              </h2>

              <p className="
                text-xs sm:text-sm
                text-muted-foreground
                mt-1
              ">
                {cv.name} · {cv.fileType} Document
              </p>

              <p className="
                hidden sm:block
                text-xs text-primary mt-1
              ">
                {cv.subtitle}
              </p>

            </div>

          </div>


          {/* Header Controls */}
          <div className="
            flex items-center
            gap-2 shrink-0
          ">

            {/* Expand / Restore Button */}
            <button
              type="button"
              onClick={toggleExpanded}
              aria-label={
                isExpanded
                  ? "Restore CV preview size"
                  : "Expand CV preview"
              }
              aria-pressed={isExpanded}
              title={
                isExpanded
                  ? "Restore size"
                  : "Expand preview"
              }
              className="
                p-2.5 rounded-xl
                bg-surface
                border border-border
                text-muted-foreground
                hover:text-primary
                hover:border-primary/50
                focus-visible:ring-2
                focus-visible:ring-primary
                transition-all
              "
            >

              {isExpanded ? (

                <Minimize2 className="w-5 h-5" />

              ) : (

                <Maximize2 className="w-5 h-5" />

              )}

            </button>


            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              title="Close preview"
              autoFocus
              className="
                p-2.5 rounded-xl
                bg-surface
                border border-border
                text-muted-foreground
                hover:text-red-400
                hover:border-red-400/50
                focus-visible:ring-2
                focus-visible:ring-primary
                transition-all
              "
            >

              <X className="w-5 h-5" />

            </button>

          </div>

        </div>


        {/* =====================================
            DOCUMENT INFORMATION BAR
            ===================================== */}

        <div className="
          flex items-center justify-between
          flex-wrap gap-2
          px-4 sm:px-6 py-3
          bg-surface/40
          border-b border-border
          shrink-0
        ">

          <div className="
            flex items-center gap-2
            text-xs text-muted-foreground
          ">

            <FileText className="
              w-4 h-4 text-primary
            " />

            {cv.fileName}

          </div>


          {/* Last Updated Date */}
          {cv.lastUpdated && (

            <div className="
              flex items-center gap-2
              text-xs text-muted-foreground
            ">

              <CalendarDays className="
                w-4 h-4 text-primary
              " />

              Updated:{" "}

              {new Date(
                cv.lastUpdated
              ).toLocaleDateString("en-US", {
                month: "long",
                year: "numeric",
                timeZone: "UTC",
              })}

            </div>

          )}

        </div>


        {/* =====================================
            PDF PREVIEW
            ===================================== */}

        <div className="
          flex-1 min-h-0
          p-2 sm:p-4
          bg-background
        ">

          <iframe
            src={`${cv.fileUrl}#toolbar=1&navpanes=0&view=FitH`}
            title={`${cv.name} - Curriculum Vitae`}
            className="
              w-full h-full
              rounded-xl
              border border-border
              bg-white
            "
          />

        </div>


        {/* =====================================
            PDF VIEWER FALLBACK NOTICE
            ===================================== */}

        <div className="
          flex items-start gap-2
          px-4 sm:px-6 py-3
          border-t border-border
          text-xs text-muted-foreground
          shrink-0
        ">

          <Info className="
            w-4 h-4
            text-primary shrink-0
          " />

          <p>
            If the PDF preview is unavailable
            on your device, open the CV in a
            new tab or download the document.
          </p>

        </div>


        {/* =====================================
            MODAL FOOTER
            ===================================== */}

        <div className="
          flex flex-col sm:flex-row
          items-center justify-between
          gap-3
          p-4 sm:p-6
          border-t border-border
          shrink-0
        ">

          <p className="
            hidden lg:block
            max-w-xs
            text-xs text-muted-foreground
            leading-relaxed
          ">
            {cv.description}
          </p>


          <div className="
            flex flex-wrap
            items-center justify-center
            gap-3
            w-full sm:w-auto
          ">


            {/* Open CV in New Tab */}
            {cv.allowOpenInNewTab && (

              <a
                href={cv.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  flex-1 sm:flex-none
                  inline-flex items-center
                  justify-center gap-2
                  px-4 py-3
                  rounded-xl
                  bg-surface
                  border border-primary/30
                  text-primary
                  text-xs sm:text-sm
                  font-medium
                  hover:bg-primary/10
                  hover:border-primary
                  focus-visible:ring-2
                  focus-visible:ring-primary
                  transition-all
                "
              >

                <ExternalLink className="w-4 h-4" />

                Open in New Tab

              </a>

            )}


            {/* Download CV */}
            {cv.allowDownload && (

              <a
                href={cv.fileUrl}
                download={cv.fileName}
                className="
                  flex-1 sm:flex-none
                  inline-flex items-center
                  justify-center gap-2
                  px-5 py-3
                  rounded-xl
                  bg-primary
                  text-background
                  text-xs sm:text-sm
                  font-semibold
                  hover:brightness-110
                  focus-visible:ring-2
                  focus-visible:ring-primary
                  focus-visible:ring-offset-2
                  focus-visible:ring-offset-background
                  transition-all
                "
              >

                <Download className="w-4 h-4" />

                Download CV

              </a>

            )}

          </div>

        </div>

      </div>

    </dialog>
  );
};
