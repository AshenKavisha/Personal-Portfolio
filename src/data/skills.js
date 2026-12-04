
const ICON_BASE =
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

export const skills = [
  // Programming Languages
  {
    id: 1,
    name: "Python",
    categories: ["Programming Languages"],
    logo: `${ICON_BASE}/python/python-original.svg`,
  },
  {
    id: 2,
    name: "Java",
    categories: ["Programming Languages"],
    logo: `${ICON_BASE}/java/java-original.svg`,
  },
  {
    id: 3,
    name: "JavaScript",
    categories: ["Programming Languages"],
    logo: `${ICON_BASE}/javascript/javascript-original.svg`,
  },
  {
    id: 4,
    name: "C#",
    categories: ["Programming Languages"],
    logo: `${ICON_BASE}/csharp/csharp-original.svg`,
  },
  {
    id: 5,
    name: "Kotlin",
    categories: [
      "Programming Languages",
      "Mobile Development",
    ],
    logo: `${ICON_BASE}/kotlin/kotlin-original.svg`,
  },
  {
    id: 6,
    name: "C++",
    categories: ["Programming Languages"],
    logo: `${ICON_BASE}/cplusplus/cplusplus-original.svg`,
  },

  // Frontend Development
  {
    id: 7,
    name: "React",
    categories: ["Frontend Development"],
    logo: `${ICON_BASE}/react/react-original.svg`,
  },
  {
    id: 8,
    name: "Next.js",
    categories: ["Frontend Development"],
    logo: `${ICON_BASE}/nextjs/nextjs-original.svg`,
  },
  {
    id: 9,
    name: "Tailwind CSS",
    categories: ["Frontend Development"],
    logo: `${ICON_BASE}/tailwindcss/tailwindcss-original.svg`,
  },
  {
    id: 10,
    name: "HTML5",
    categories: ["Frontend Development"],
    logo: `${ICON_BASE}/html5/html5-original.svg`,
  },
  {
    id: 11,
    name: "CSS3",
    categories: ["Frontend Development"],
    logo: `${ICON_BASE}/css3/css3-original.svg`,
  },
  {
    id: 12,
    name: "Bootstrap",
    categories: ["Frontend Development"],
    logo: `${ICON_BASE}/bootstrap/bootstrap-original.svg`,
  },

  // Backend Development
  {
    id: 13,
    name: "Node.js",
    categories: ["Backend Development"],
    logo: `${ICON_BASE}/nodejs/nodejs-original.svg`,
  },
  {
    id: 14,
    name: "Express.js",
    categories: ["Backend Development"],
    logo: `${ICON_BASE}/express/express-original.svg`,
  },
  {
    id: 15,
    name: "Spring Boot",
    categories: ["Backend Development"],
    logo: `${ICON_BASE}/spring/spring-original.svg`,
  },
  {
    id: 16,
    name: "ASP.NET Core",
    categories: ["Backend Development"],
    logo: `${ICON_BASE}/dotnetcore/dotnetcore-original.svg`,
  },

  // Mobile Development
  {
    id: 17,
    name: "React Native",
    categories: ["Mobile Development"],
    logo: `${ICON_BASE}/react/react-original.svg`,
  },

  // Databases
  {
    id: 18,
    name: "MongoDB",
    categories: ["Databases"],
    logo: `${ICON_BASE}/mongodb/mongodb-original.svg`,
  },
  {
    id: 19,
    name: "MySQL",
    categories: ["Databases"],
    logo: `${ICON_BASE}/mysql/mysql-original.svg`,
  },
  {
    id: 20,
    name: "PostgreSQL",
    categories: ["Databases"],
    logo: `${ICON_BASE}/postgresql/postgresql-original.svg`,
  },
  {
    id: 21,
    name: "SQL Server",
    categories: ["Databases"],
    logo: `${ICON_BASE}/microsoftsqlserver/microsoftsqlserver-original.svg`,
  },

  // AI & Data Science
  {
    id: 22,
    name: "TensorFlow",
    categories: ["AI & Data Science"],
    logo: `${ICON_BASE}/tensorflow/tensorflow-original.svg`,
  },
  {
    id: 23,
    name: "Keras",
    categories: ["AI & Data Science"],
    logo: `${ICON_BASE}/keras/keras-original.svg`,
  },
  {
    id: 24,
    name: "NumPy",
    categories: ["AI & Data Science"],
    logo: `${ICON_BASE}/numpy/numpy-original.svg`,
  },
  {
    id: 25,
    name: "Pandas",
    categories: ["AI & Data Science"],
    logo: `${ICON_BASE}/pandas/pandas-original.svg`,
  },
  {
    id: 26,
    name: "Scikit-learn",
    categories: ["AI & Data Science"],
    logo: `${ICON_BASE}/scikitlearn/scikitlearn-original.svg`,
  },
  {
    id: 27,
    name: "R",
    categories: ["AI & Data Science"],
    logo: `${ICON_BASE}/r/r-original.svg`,
  },
  {
    id: 28,
    name: "Jupyter",
    categories: ["AI & Data Science"],
    logo: `${ICON_BASE}/jupyter/jupyter-original.svg`,
  },
  {
    id: 29,
    name: "Power BI",
    categories: ["AI & Data Science"],
    logo: "https://api.iconify.design/logos/microsoft-power-bi.svg",
  },

  // DevOps & Tools
  {
    id: 30,
    name: "Docker",
    categories: ["DevOps & Tools"],
    logo: `${ICON_BASE}/docker/docker-original.svg`,
  },
  {
    id: 31,
    name: "Git",
    categories: ["DevOps & Tools"],
    logo: `${ICON_BASE}/git/git-original.svg`,
  },
  {
    id: 32,
    name: "GitHub",
    categories: ["DevOps & Tools"],
    logo: `${ICON_BASE}/github/github-original.svg`,
  },
  {
    id: 33,
    name: "GitHub Actions",
    categories: ["DevOps & Tools"],
    logo: `${ICON_BASE}/githubactions/githubactions-original.svg`,
  },
  {
    id: 34,
    name: "Jenkins",
    categories: ["DevOps & Tools"],
    logo: `${ICON_BASE}/jenkins/jenkins-original.svg`,
  },
  {
    id: 35,
    name: "AWS",
    categories: ["DevOps & Tools"],
    logo: `${ICON_BASE}/amazonwebservices/amazonwebservices-original-wordmark.svg`,
  },
  {
    id: 36,
    name: "SonarQube",
    categories: ["DevOps & Tools"],
    logo: `${ICON_BASE}/sonarqube/sonarqube-original.svg`,
  },
];

export const skillCategories = [
  "All",
  ...new Set(
    skills.flatMap((skill) => skill.categories)
  ),
];
