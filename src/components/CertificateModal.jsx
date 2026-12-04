
import { useEffect, useRef } from "react";
import {
  X,
  Award,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";

export const CertificateModal = ({
  certification,
  onClose,
}) => {
  const dialogRef = useRef(null);

  // Open and close the native dialog
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!certification || !dialog) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    if (!dialog.open) {
      dialog.showModal();
    }

    return () => {
      document.body.style.overflow = previousOverflow;

      if (dialog.open) {
        dialog.close();
      }
    };
  }, [certification]);

  // Do not render when no certificate is selected
  if (!certification) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="certificate-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 m-auto
      w-[calc(100%-2rem)] max-w-5xl
      max-h-[90dvh] p-0
      bg-card text-foreground
      border border-border rounded-2xl
      overflow-y-auto
      backdrop:bg-black/80
      backdrop:backdrop-blur-md
      shadow-2xl"
    >
      {/* Modal Content */}
      <div className="relative">

        {/* Modal Header */}
        <div
          className="flex items-start justify-between
          gap-4 p-5 md:p-6 border-b border-border"
        >
          <div className="flex items-start gap-3">

            <div
              className="w-12 h-12 shrink-0
              rounded-xl bg-primary/10
              flex items-center justify-center"
            >
              <Award className="w-6 h-6 text-primary" />
            </div>

            <div>
              <h2
                id="certificate-modal-title"
                className="text-lg md:text-xl font-semibold"
              >
                {certification.title}
              </h2>

              {certification.issuer && (
                <p className="text-primary text-sm mt-1">
                  {certification.issuer}
                </p>
              )}
            </div>
          </div>

          {/* Close Button */}
          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label="Close certificate preview"
            className="w-10 h-10 shrink-0 rounded-full
            bg-surface border border-border
            flex items-center justify-center
            text-muted-foreground
            hover:text-primary hover:border-primary
            transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Certificate Image */}
        <div className="p-4 md:p-8">

          <div
            className="relative overflow-hidden
            rounded-xl bg-background
            border border-border select-none"
            onContextMenu={(event) => event.preventDefault()}
          >
            {certification.thumbnail ? (
              <img
                src={certification.thumbnail}
                alt={`${certification.title} certificate preview`}
                draggable={false}
                className="w-full max-h-[65vh]
                object-contain select-none"
              />
            ) : (
              <div className="py-20 text-center">
                <Award
                  className="w-16 h-16 text-primary
                  mx-auto mb-4"
                />

                <p className="text-muted-foreground">
                  Certificate preview unavailable.
                </p>
              </div>
            )}

            {/* Visual Watermark */}
            
          </div>

          {/* Preview Notice */}
          <div
            className="flex items-center justify-center
            gap-2 mt-4 text-xs md:text-sm
            text-muted-foreground"
          >
            <ShieldCheck
              className="w-4 h-4 text-primary shrink-0"
            />

            <span>
              Provided for portfolio viewing purposes only.
            </span>
          </div>
        </div>

        {/* Modal Footer */}
        <div
          className="flex flex-wrap items-center
          justify-between gap-4 p-5 md:p-6
          border-t border-border"
        >
          <div>
            {certification.credentialId && (
              <p className="text-xs text-muted-foreground break-all">
                Credential ID: {certification.credentialId}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">

            {/* Official Verification Link */}
            {certification.credentialUrl && (
              <a
                href={certification.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2
                px-4 py-2 rounded-full
                border border-primary/30 text-primary
                text-sm hover:bg-primary/10
                transition-colors"
              >
                Verify Credential

                <ExternalLink className="w-4 h-4" />
              </a>
            )}

            {/* Close Modal */}
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-full
              bg-primary text-background
              text-sm font-medium
              hover:bg-primary/80 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
};
