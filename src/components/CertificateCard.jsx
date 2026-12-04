
import { useState } from "react";
import {
  Award,
  BookOpen,
  CalendarDays,
  Eye,
  ExternalLink,
  Fingerprint,
} from "lucide-react";

// Format the certificate issue date
const formatDate = (date) => {
  if (!date) return null;

  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
};

export const CertificateCard = ({
  certification,
  index = 0,
  onPreview,
}) => {
  const [imageFailed, setImageFailed] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  const hasCertificate = certification.hasCertificate === true;

  const Icon = hasCertificate ? Award : BookOpen;

  return (
    <article
      className="group glass rounded-2xl overflow-hidden
      border border-border/50 hover:border-primary/40
      transition-all duration-300 hover:-translate-y-1
      animate-fade-in flex flex-col h-full"
      style={{
        animationDelay: `${index * 100}ms`,
      }}
    >
     {/* Certificate Thumbnail */}
<div
  className="relative aspect-[16/10] bg-surface overflow-hidden select-none"
  onContextMenu={(event) => {
    if (hasCertificate) {
      event.preventDefault();
    }
  }}
>
        {certification.thumbnail && !imageFailed ? (
          <img
  src={certification.thumbnail}
  alt={
    hasCertificate
      ? `${certification.title} certificate`
      : `${certification.title} course illustration`
  }
  loading="lazy"
  draggable={!hasCertificate}
  onError={() => setImageFailed(true)}
  className={`w-full h-full transition-transform
    duration-500 group-hover:scale-105
    ${
      hasCertificate
        ? "object-contain select-none pointer-events-none"
        : "object-cover"
    }`}
/>
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Icon className="w-16 h-16 text-primary/50" />
          </div>
        )}

        {/* Certificate Type */}
        <div className="absolute top-3 left-3">
          <span
            className="px-3 py-1.5 rounded-full text-xs
            font-medium bg-background/90 text-primary
            border border-primary/20 backdrop-blur-md"
          >
            {hasCertificate ? certification.type : "Coursework"}
          </span>
        </div>

        {/* Image Preview Button */}
        {hasCertificate && (
          <button
            type="button"
            aria-label={`Preview ${certification.title}`}
            onClick={() => onPreview(certification)}
            className="absolute bottom-3 right-3
            w-10 h-10 rounded-full bg-background/90
            border border-primary/30 text-primary
            flex items-center justify-center
            hover:bg-primary hover:text-background
            transition-colors duration-300"
          >
            <Eye className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Card Content */}
      <div className="p-5 md:p-6 flex flex-col flex-1">
        {/* Category */}
        <span
          className="text-primary text-xs font-medium
          uppercase tracking-wider"
        >
          {certification.category}
        </span>

        {/* Certificate Title */}
        <h3
          className="text-xl font-semibold text-foreground
          mt-3 leading-snug group-hover:text-primary
          transition-colors duration-300"
        >
          {certification.title}
        </h3>

        {/* Issuing Organization */}
        {certification.issuer && (
          <div className="flex items-center gap-3 mt-4">
            <div
              className="w-10 h-10 shrink-0 rounded-lg
              bg-white overflow-hidden flex items-center
              justify-center"
            >
              {certification.logo && !logoFailed ? (
                <img
                  src={certification.logo}
                  alt={`${certification.issuer} logo`}
                  loading="lazy"
                  onError={() => setLogoFailed(true)}
                  className="w-full h-full object-contain p-1"
                />
              ) : (
                <Award className="w-5 h-5 text-teal-600" />
              )}
            </div>

            <div className="min-w-0">
              <p className="text-sm font-medium text-foreground">
                {certification.issuer}
              </p>

              {certification.department && (
                <p className="text-xs text-muted-foreground mt-1">
                  {certification.department}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Issue Date */}
        {certification.issueDate && (
          <div
            className="flex items-center gap-2 mt-4
            text-sm text-muted-foreground"
          >
            <CalendarDays className="w-4 h-4 text-primary" />

            <span>
              Issued {formatDate(certification.issueDate)}
            </span>
          </div>
        )}

        {/* Credential ID */}
        {certification.credentialId && (
          <div
            className="flex items-start gap-2 mt-2
            text-xs text-muted-foreground"
          >
            <Fingerprint className="w-4 h-4 text-primary shrink-0" />

            <span className="break-all">
              Credential ID: {certification.credentialId}
            </span>
          </div>
        )}

        {/* Description */}
        <p
          className="text-sm text-muted-foreground
          leading-relaxed mt-4"
        >
          {certification.description}
        </p>

        {/* Skills */}
        {certification.skills?.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-5 mb-5">
            {certification.skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 rounded-full
                bg-surface border border-border/50
                text-xs text-muted-foreground
                hover:text-primary hover:border-primary/40
                transition-colors duration-300"
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-auto pt-5 border-t border-border/50">
          {hasCertificate ? (
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onPreview(certification)}
                className="inline-flex items-center gap-2
                text-primary text-sm font-medium
                hover:text-primary/80 transition-colors"
              >
                <Eye className="w-4 h-4" />

                View Certificate
              </button>

            </div>
          ) : (
            <div
              className="flex items-center gap-2
              text-sm text-muted-foreground"
            >
              <BookOpen className="w-4 h-4 text-primary" />

              Additional Coursework
            </div>
          )}

          {/* Credential Verification */}
          {certification.credentialUrl && (
            <a
              href={certification.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4
              text-sm text-primary hover:underline"
            >
              Verify Credential

              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
