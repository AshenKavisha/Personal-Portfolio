
import { projects } from "@/data/projects";
import { certifications } from "@/data/certifications";

// Dynamically calculate portfolio statistics
const liveProjectCount = projects.filter(
  (project) => Boolean(project.link)
).length;

const aimlCertificateCount = certifications.filter(
  (certification) =>
    certification.category === "AI & Machine Learning" &&
    certification.hasCertificate === true
).length;

export const achievements = [
  // ==========================================
  // 01. DOG BREED CLASSIFICATION
  // ==========================================

  {
    id: 1,
    title: "Dog Breed Classification",
    value: 92,
    suffix: "%",
    category: "Artificial Intelligence",
    description:
      "Achieved 92% model accuracy using MobileNetV2 transfer learning to classify five dog breeds.",
    icon: "brain",
    color: "teal",
    link: "/projects/dog-breed-classifier",
    linkLabel: "View Project",
  },

  // ==========================================
  // 02. IPO PROFITABILITY PREDICTION
  // ==========================================

  {
    id: 2,
    title: "IPO Profitability Prediction",
    value: 87,
    suffix: "%",
    category: "Machine Learning",
    description:
      "Achieved 87% accuracy using a five-layer feedforward neural network trained on historical IPO data.",
    icon: "trending-up",
    color: "blue",
    link: "/projects/ipo-profitability-prediction",
    linkLabel: "View Project",
  },

  // ==========================================
  // 03. LARGE DATASET PROCESSING
  // ==========================================

  {
    id: 3,
    title: "Large Dataset Processing",
    value: 45211,
    suffix: "",
    category: "Data Science",
    description:
      "Performed feature engineering and preprocessing on 45,211 bank marketing records, creating eight new features.",
    icon: "database",
    color: "purple",
    link: "/projects/bank-marketing-prediction",
    linkLabel: "View Project",
  },

  // ==========================================
  // 04. FEATURE REDUCTION
  // ==========================================

  {
    id: 4,
    title: "Feature Space Reduction",
    value: Math.round(((68 - 30) / 68) * 100),
    suffix: "%",
    category: "Feature Engineering",
    description:
      "Reduced 68 encoded columns to 30 informative features during the bank marketing machine learning project.",
    icon: "chart",
    color: "amber",
    link: "/projects/bank-marketing-prediction",
    linkLabel: "View Project",
  },

  // ==========================================
  // 05. LIVE PROJECT PORTFOLIO
  // ==========================================

  {
    id: 5,
    title: "Live Project Portfolio",
    value: liveProjectCount,
    suffix: "",
    category: "Software Development",
    description:
      "Built a portfolio of projects with live demonstrations across web development, machine learning, and data analytics.",
    icon: "cloud",
    color: "teal",
    link: "/all-projects",
    linkLabel: "Explore Projects",
  },

  // ==========================================
  // 06. AI/ML ENGINEERING CERTIFICATIONS
  // ==========================================

  {
    id: 6,
    title: "AI/ML Engineering",
    value: aimlCertificateCount,
    suffix: " Stages",
    category: "Continuous Learning",
    description:
      "Completed the three listed stages of the SLIIT AI/ML Engineer programme.",
    icon: "award",
    color: "amber",
    link: "/all-certifications",
    linkLabel: "View Certifications",
  },
];
