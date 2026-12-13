
// Single source of truth for every project.
// slug: unique URL identifier
// featured: eligible for homepage display
// link: "" -> hides the live-demo icon
// github: "" -> hides the GitHub icon

export const projects = [
  {
    title: "AssignmentService",
    slug: "assignment-service",
    category: "Web Development",
    description:
      "Full-stack assignment management platform with role-based dashboards for students, faculty, and administrators. Features include assignment creation/submission, automated handover notifications, grading workflows, and administrative controls for course management.",
    image: "/projects/project1.png",
    tags: [
      "Spring Boot",
      "React",
      "PostgreSQL",
      "REST API",
      "JWT Authentication",
    ],
    link: "https://assignmentservice.net",
    github: "https://github.com/AshenKavisha/ASSIGNMENTNEW/tree/main",
    featured: true,
  },
  {
    title: "Bank Marketing – Term Deposit Prediction & Call Planner",
    slug: "bank-marketing-prediction",
    category: "AI & Machine Learning",
    description:
      "Group machine learning project that helps a bank call centre decide which customers to phone first. Predicts who is likely to subscribe to a term deposit and ranks customers into 10 priority groups, using the UCI Bank Marketing dataset (45,211 records). My part: feature engineering and preprocessing, creating 8 new features and narrowing 68 encoded columns down to the 30 most informative. Also deployed the live Streamlit app with demo customers and CSV upload.",
    image: "/projects/project10.png",
    tags: [
      "Python",
      "Machine Learning",
      "Feature Engineering",
      "Scikit-learn",
      "XGBoost",
      "Pandas",
      "Streamlit",
      "Git",
    ],
    link: "https://ashenkavisha-bank-marketing-call-planner.streamlit.app",
    github: "https://github.com/IT24102228/Bank-and-Marketing-ML-Model",
    featured: true,
  },
  {
    title: "Dog Breed Classifier",
    slug: "dog-breed-classifier",
    category: "AI & Machine Learning",
    description:
      "CNN-based image classifier distinguishing between 5 dog breeds (Golden Retriever, Labrador, German Shepherd, Poodle, Beagle) with 92% accuracy. Trained on 926 labeled images using transfer learning with MobileNetV2 architecture and data augmentation techniques.",
    image: "/projects/project3.png",
    tags: [
      "TensorFlow",
      "CNN",
      "Python",
      "Keras",
      "OpenCV",
    ],
    link: "https://pawvision-ai.streamlit.app/",
    github: "https://github.com/AshenKavisha/Image-Classification",
    featured: true,
  },
  {
    title: "E-Library Mobile App",
    slug: "e-library-mobile-app",
    category: "Mobile Development",
    description:
      "Cross-platform mobile e-library application for browsing, borrowing, and managing digital book collections. Features include user authentication, book search/filtering, digital checkout/return system, reading progress tracking, and admin dashboard for inventory management.",
    image: "/projects/project4.png",
    tags: [
      "React Native",
      "Node.js",
      "MongoDB",
      "Express",
      "JWT",
    ],
    link: "",
    github: "https://github.com/AshenKavisha/E-LIBRARY-APPLICATION",
    featured: false,
  },
  {
    title: "NASA APOD Gallery",
    slug: "nasa-apod-gallery",
    category: "Web Development",
    description:
      "Full-stack ASP.NET Core MVC web application that integrates NASA's Astronomy Picture of the Day (APOD) API to fetch and display astronomy images and videos. Features SQL Server database storage using raw ADO.NET, duplicate prevention, parameterized SQL queries, and a responsive Bootstrap gallery.",
    image: "/projects/project7.png",
    tags: [
      "ASP.NET Core",
      "C#",
      "SQL Server",
      "ADO.NET",
      "NASA API",
      "Bootstrap",
    ],
    link: "https://nasa-apod-gallery-2026-f0huc6h7bra2hye9.eastasia-01.azurewebsites.net/",
    github: "https://github.com/AshenKavisha/nasa-apod-gallery",
    featured: true,
  },
  {
    title: "PipelineLab — Interactive CI/CD Playground",
    slug: "cicd-pipeline-aws",
    category: "DevOps",
    description:
      "Full-stack cloud-hosted educational DevOps playground with a drag-and-drop visual builder, HTML/CSS editor, automated CI/CD, live pipeline monitoring, personal workspaces, deployment history and HTTPS publishing on Oracle Cloud.",
    image: "/projects/project6.png",
    tags: [
      "React",
      "Vite",
      "Material UI",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Git",
      "GitHub",
      "Jenkins",
      "Docker",
      "Docker Hub",
      "SonarQube",
      "Nginx",
      "Linux",
      "Oracle Cloud",
      "GrapesJS",
      "Monaco Editor",
    ],
    link: "https://pipelinelab.duckdns.org",
    github: "https://github.com/AshenKavisha/PipelineLab",
    featured: true,
  },
  {
    title: "IPO Listing Profitability Prediction",
    slug: "ipo-profitability-prediction",
    category: "AI & Machine Learning",
    description:
      "A 5-layer feedforward neural network predicting IPO listing profitability on listing day, trained on 318 Indian IPOs from 2015-2023. Achieved 87% accuracy using technical indicators, market sentiment, and macroeconomic features as input variables.",
    image: "/projects/project2.png",
    tags: [
      "TensorFlow",
      "Keras",
      "Python",
      "Scikit-learn",
      "Pandas",
    ],
    link: "",
    github: "https://github.com/AshenKavisha/IPO-Prediction-with-TensorFlow-Keras",
    featured: false,
  },
  {
    title: "Real-time Chat Application",
    slug: "real-time-chat-application",
    category: "Web Development",
    description:
      "Full-featured real-time chat application with room-based messaging, user authentication, message persistence, and typing indicators. Built using WebSocket technology for low-latency communication and responsive design for mobile/desktop use.",
    image: "/projects/project5.png",
    tags: [
      "Socket.io",
      "React",
      "Node.js",
      "MongoDB",
      "Tailwind CSS",
    ],
    link: "",
    github: "",
    featured: false,
  },
  {
    title: "Retail Banking Data Warehouse & BI Solution",
    slug: "retail-banking-dwbi",
    category: "Data Science & Analytics",
    description:
      "End-to-end retail banking data warehousing and business intelligence solution built using the Czech Financial Dataset. Features include ETL pipelines, a dimensional data warehouse with transaction and loan fact tables, incremental data loading, SQL-based data marts for financial analysis, data validation and reconciliation, and interactive Power BI dashboards for transaction trends, cash flow, and regional loan performance.",
    image: "/projects/project8.png",
    tags: [
      "SQL Server",
      "T-SQL",
      "Power BI",
      "ETL",
      "Data Warehousing",
      "Data Engineering",
      "Business Intelligence",
    ],
    link: "",
    github: "https://github.com/AshenKavisha/Bank_Finance-DWBI-Solution",
    featured: false,
  },
  {
    title: "NEXTGENEDU AI – University Admission Analysis",
    slug: "nextgenedu-ai",
    category: "Data Science & Analytics",
    description:
      "University admission analysis and decision-support application built using 400 graduate applicant records. Combines statistical testing, regression model comparison, PCA regression, and Naive Bayes classification. Features include individual predictions, bulk CSV uploads, adjustable feature weights, applicant ranking, percentage and seat-based interview shortlisting, radar profiles, downloadable reports, and visual explanations of analytical findings.",
    image: "/projects/project9.png",
    tags: [
      "R",
      "Python",
      "R Shiny",
      "Jupyter Notebook",
      "Statistical Modelling",
      "Predictive Analytics",
      "PCA",
      "Data Visualization",
    ],
    link: "https://nextgenedu.shinyapps.io/nextgenedu/",
    github: "https://github.com/IT24102228/University-Admission-Analysis",
    featured: false,
  },
  {
    title: "AI Football Analysis System",
    slug: "football-analysis-yolo",
    category: "AI & Machine Learning",
    description:
      "An AI-powered football analysis system using YOLO and computer vision for player detection, multi-object tracking, automatic team classification, ball possession analysis, and player speed and distance estimation.",
    image: "/projects/project11.png",
    tags: [
      "Python",
      "YOLO",
      "Deep Learning",
      "Computer Vision",
      "OpenCV",
      "ByteTrack",
      "Supervision",
      "Scikit-learn",
      "K-Means",
      "NumPy",
      "Pandas",
    ],
    link: "",
    github: "https://github.com/AshenKavisha/football-analysis-yolo",
    featured: true,
  },
];

// ==========================================
// PROJECT FILTERING
// ==========================================

// Dynamically generate project categories
export const projectCategories = [
  "All",
  ...new Set(
    projects.map((project) => project.category)
  ),
];

// Dynamically generate technology filters
export const projectTechnologies = [
  "All",
  ...Array.from(
    new Set(
      projects.flatMap((project) => project.tags)
    )
  ).sort((a, b) => a.localeCompare(b)),
];

// Map skill names to project technology tags
export const technologyAliases = {
  "Express.js": "Express",
  "AWS": "AWS EC2",
  "Jupyter": "Jupyter Notebook",
};

// Get the corresponding technology tag
export const getTechnologyTag = (skillName) => {
  return technologyAliases[skillName] || skillName;
};

// Find projects associated with a technical skill
export const getProjectsBySkill = (skillName) => {
  const technology = getTechnologyTag(skillName);

  return projects.filter((project) =>
    project.tags.includes(technology)
  );
};

// ==========================================
// PROJECT DETAILS
// ==========================================

// Find an individual project using its URL slug
export const getProjectBySlug = (slug) => {
  return projects.find(
    (project) => project.slug === slug
  );
};

// Find related projects based on category and technologies
export const getRelatedProjects = (
  currentProject,
  limit = 3
) => {
  if (!currentProject) return [];

  return projects
    .filter(
      (project) => project.slug !== currentProject.slug
    )
    .map((project) => {
      const sharedTechnologies = project.tags.filter(
        (tag) => currentProject.tags.includes(tag)
      ).length;

      const sameCategory =
        project.category === currentProject.category;

      const score =
        sharedTechnologies + (sameCategory ? 3 : 0);

      return {
        project,
        score,
      };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.project);
};

// ==========================================
// HOMEPAGE FEATURED PROJECTS
// ==========================================

// Display a maximum of six featured projects.
// Newest added projects appear first.
// Append future projects to the end of the array.

export const featuredProjects = projects
  .filter((project) => project.featured)
  .reverse()
  .slice(0, 6);

// Automatically identify the latest featured project
export const latestProject = featuredProjects[0] ?? null;
