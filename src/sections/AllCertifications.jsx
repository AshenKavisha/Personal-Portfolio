
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Award,
  BookOpen,
  Search,
  X,
  GraduationCap,
  SearchX,
} from "lucide-react";

import { certifications } from "@/data/certifications";
import { CertificateCard } from "@/components/CertificateCard";
import { CertificateModal } from "@/components/CertificateModal";

// Generate categories automatically
const categories = [
  "All",
  ...new Set(
    certifications.map(
      (certification) => certification.category
    )
  ),
];

export const AllCertifications = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeType, setActiveType] = useState("All");
  const [selectedCertificate, setSelectedCertificate] =
    useState(null);

  // Calculate statistics
  const certificateCount = certifications.filter(
    (certification) => certification.hasCertificate === true
  ).length;

  const courseworkCount = certifications.filter(
    (certification) => certification.hasCertificate === false
  ).length;

  // Search and filter certifications
  const filteredCertifications = certifications.filter(
    (certification) => {
      const query = searchQuery.trim().toLowerCase();

      const searchableText = [
        certification.title,
        certification.issuer,
        certification.department,
        certification.category,
        certification.description,
        ...(certification.skills || []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchableText.includes(query);

      const matchesCategory =
        activeCategory === "All" ||
        certification.category === activeCategory;

      const matchesType =
        activeType === "All" ||
        (activeType === "Certificates" &&
          certification.hasCertificate === true) ||
        (activeType === "Coursework" &&
          certification.hasCertificate === false);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesType
      );
    }
  );

  // Reset all filters
  const resetFilters = () => {
    setSearchQuery("");
    setActiveCategory("All");
    setActiveType("All");
  };

  return (
    <main className="relative min-h-screen pt-32 pb-24">

      {/* Background Decoration */}
      <div
        aria-hidden="true"
        className="absolute top-40 right-0
        w-80 h-80 bg-primary/5 rounded-full
        blur-3xl pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Back Button */}
        <Link
          to="/#certifications"
          className="inline-flex items-center gap-2
          text-muted-foreground hover:text-primary
          transition-colors mb-10 group"
        >
          <ArrowLeft
            className="w-4 h-4
            group-hover:-translate-x-1
            transition-transform"
          />

          Back to Home
        </Link>

        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">

          <div
            className="inline-flex items-center gap-2
            px-4 py-2 rounded-full bg-primary/10
            border border-primary/20 text-primary
            text-sm mb-5"
          >
            <GraduationCap className="w-4 h-4" />

            My Learning Journey
          </div>

          <h1
            className="text-4xl md:text-6xl
            font-bold text-foreground mb-5"
          >
            All{" "}
            <span className="text-primary glow-text">
              Certifications
            </span>
          </h1>

          <p className="text-muted-foreground leading-relaxed">
            Explore my certifications, professional
            development workshops, and additional coursework
            across artificial intelligence, machine learning,
            web development, and data science.
          </p>
        </div>

        {/* Statistics */}
        <div
          className="grid grid-cols-3 gap-3 md:gap-5
          max-w-2xl mx-auto mb-14"
        >
          {[
            {
              icon: GraduationCap,
              value: certifications.length,
              label: "Total Achievements",
            },
            {
              icon: Award,
              value: certificateCount,
              label: "Certificates",
            },
            {
              icon: BookOpen,
              value: courseworkCount,
              label: "Coursework",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="glass rounded-2xl
              border border-border/50
              p-3 md:p-6 text-center
              hover:border-primary/30 transition-colors"
            >
              <stat.icon
                className="w-6 h-6 md:w-7 md:h-7
                text-primary mx-auto mb-3"
              />

              <p className="text-2xl md:text-3xl font-bold">
                {stat.value}
              </p>

              <p
                className="text-xs md:text-sm
                text-muted-foreground mt-2"
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Search and Filter Container */}
        <div
          className="glass rounded-2xl
          border border-border/50
          p-5 md:p-7 mb-10"
        >

          {/* Search Input */}
          <div className="relative mb-6">

            <Search
              className="absolute left-4 top-1/2
              -translate-y-1/2 w-5 h-5
              text-muted-foreground"
            />

            <input
              type="search"
              aria-label="Search certifications"
              value={searchQuery}
              onChange={(event) =>
                setSearchQuery(event.target.value)
              }
              placeholder="Search certificates, courses, or skills..."
              className="w-full bg-background
              border border-border rounded-xl
              py-3.5 pl-12 pr-12 text-foreground
              placeholder:text-muted-foreground
              focus:outline-none focus:border-primary
              transition-colors"
            />

            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2
                -translate-y-1/2 text-muted-foreground
                hover:text-primary"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Type Filters */}
          <div className="mb-6">

            <p
              className="text-sm font-medium
              text-foreground mb-3"
            >
              Achievement Type
            </p>

            <div className="flex flex-wrap gap-2">
              {["All", "Certificates", "Coursework"].map(
                (type) => (
                  <button
                    key={type}
                    type="button"
                    aria-pressed={activeType === type}
                    onClick={() => setActiveType(type)}
                    className={`px-4 py-2 rounded-full
                    text-sm border transition-all
                    ${
                      activeType === type
                        ? "bg-primary text-background border-primary"
                        : "bg-surface text-muted-foreground border-border hover:text-primary hover:border-primary/40"
                    }`}
                  >
                    {type}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Category Filters */}
          <div>

            <p
              className="text-sm font-medium
              text-foreground mb-3"
            >
              Category
            </p>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full
                  text-sm border transition-all
                  ${
                    activeCategory === category
                      ? "bg-primary text-background border-primary"
                      : "bg-surface text-muted-foreground border-border hover:text-primary hover:border-primary/40"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Header */}
        <div
          className="flex flex-wrap items-center
          justify-between gap-4 mb-6"
        >
          <p
            aria-live="polite"
            className="text-sm text-muted-foreground"
          >
            Showing{" "}
            <span className="text-primary font-semibold">
              {filteredCertifications.length}
            </span>{" "}
            of {certifications.length} achievements
          </p>

          {(searchQuery ||
            activeCategory !== "All" ||
            activeType !== "All") && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-2
              text-sm text-primary hover:underline"
            >
              <X className="w-4 h-4" />

              Clear Filters
            </button>
          )}
        </div>

        {/* Certificate Grid */}
        {filteredCertifications.length > 0 ? (
          <div
            className="grid grid-cols-1
            md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredCertifications.map(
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
        ) : (
          /* Empty Results */
          <div
            className="glass rounded-2xl
            border border-border/50
            py-20 px-6 text-center"
          >
            <SearchX
              className="w-16 h-16 text-primary/50
              mx-auto mb-5"
            />

            <h3 className="text-xl font-semibold mb-3">
              No Results Found
            </h3>

            <p className="text-muted-foreground mb-6">
              Try a different search term or change your
              selected filters.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="px-6 py-3 rounded-full
              bg-primary text-background font-medium
              hover:bg-primary/80 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Certificate Preview Modal */}
      <CertificateModal
        certification={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </main>
  );
};
