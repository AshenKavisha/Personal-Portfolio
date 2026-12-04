
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Award,
  BookOpen,
  ArrowRight,
  GraduationCap,
} from "lucide-react";

import { certifications } from "@/data/certifications";
import { CertificateCard } from "@/components/CertificateCard";
import { CertificateModal } from "@/components/CertificateModal";

export const Certifications = () => {
  // Store the selected certificate
  const [selectedCertificate, setSelectedCertificate] =
    useState(null);

  // Get featured certificates
  const featuredCertifications = certifications.filter(
    (certification) => certification.featured
  );

  // Count actual certificates
  const certificateCount = certifications.filter(
    (certification) => certification.hasCertificate
  ).length;

  // Count additional coursework
  const courseworkCount = certifications.filter(
    (certification) => !certification.hasCertificate
  ).length;

  return (
    <section
      id="certifications"
      className="relative py-24 md:py-32 scroll-mt-20"
    >
      {/* Background Decoration */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 right-0
        w-72 h-72 bg-primary/5
        rounded-full blur-3xl pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">

          <div
            className="inline-flex items-center gap-2
            px-4 py-2 rounded-full
            bg-primary/10 border border-primary/20
            text-primary text-sm mb-5"
          >
            <GraduationCap className="w-4 h-4" />

            Continuous Learning
          </div>

          <h2
            className="text-3xl md:text-5xl
            font-bold text-foreground mb-5"
          >
            Certifications &{" "}
            <span className="text-primary glow-text">
              Learning
            </span>
          </h2>

          <p
            className="text-muted-foreground
            leading-relaxed"
          >
            A collection of certifications, professional
            development workshops, and additional coursework
            reflecting my commitment to continuous learning
            and technical growth.
          </p>
        </div>

        {/* Certification Statistics */}
        <div
          className="grid grid-cols-2 gap-4
          max-w-xl mx-auto mb-14"
        >
          {/* Certificates Count */}
          <div
            className="glass rounded-2xl p-5
            border border-border/50
            hover:border-primary/30
            transition-colors text-center"
          >
            <Award
              className="w-7 h-7 text-primary
              mx-auto mb-3"
            />

            <p className="text-3xl font-bold text-foreground">
              {certificateCount}
            </p>

            <p className="text-sm text-muted-foreground mt-1">
              Certificates
            </p>
          </div>

          {/* Coursework Count */}
          <div
            className="glass rounded-2xl p-5
            border border-border/50
            hover:border-primary/30
            transition-colors text-center"
          >
            <BookOpen
              className="w-7 h-7 text-primary
              mx-auto mb-3"
            />

            <p className="text-3xl font-bold text-foreground">
              {courseworkCount}
            </p>

            <p className="text-sm text-muted-foreground mt-1">
              Additional Courses
            </p>
          </div>
        </div>

        {/* Featured Certificates Header */}
        <div
          className="flex flex-wrap items-center
          justify-between gap-4 mb-6"
        >
          <h3 className="text-xl font-semibold text-foreground">
            Featured Certifications
          </h3>

          <span className="text-sm text-muted-foreground">
            Showing {featuredCertifications.length} of{" "}
            {certifications.length}
          </span>
        </div>

        {/* Certificate Cards */}
        <div
          className="grid grid-cols-1
          md:grid-cols-2 lg:grid-cols-3
          xl:grid-cols-4 gap-6"
        >
          {featuredCertifications.map(
            (certification, index) => (
              <CertificateCard
                key={certification.id}
                certification={certification}
                index={index}
                onPreview={setSelectedCertificate}
              />
            )
          )}
        </div>

        {/* View All Certifications Button */}
        <div className="flex justify-center mt-12">
          <Link
            to="/all-certifications"
            className="group inline-flex items-center
            justify-center gap-3 px-7 py-3.5
            rounded-full border border-primary/40
            text-primary font-medium
            hover:bg-primary hover:text-background
            transition-all duration-300"
          >
            View All Certifications

            <ArrowRight
              className="w-5 h-5
              group-hover:translate-x-1
              transition-transform duration-300"
            />
          </Link>
        </div>
      </div>

      {/* Certificate Preview Modal */}
      <CertificateModal
        certification={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </section>
  );
};
