
export const projectDetails = {
  // ==========================================
  // 01. ASSIGNMENT SERVICE
  // ==========================================

  "assignment-service": {
    tagline:
      "A centralized platform for managing academic assignments and grading workflows.",

    problem:
      "Managing assignments, submissions, grading, and communication between students and faculty can become complicated when information is distributed across multiple systems.",

    solution:
      "A full-stack assignment management platform that centralizes academic workflows through role-based dashboards for students, faculty, and administrators.",

    features: [
      "Role-based user authentication",
      "Student, faculty, and administrator dashboards",
      "Assignment creation and submission",
      "Automated handover notifications",
      "Assignment grading workflows",
      "Administrative course management",
    ],

    contributions: [],

    workflow: [
      "React User Interface",
      "REST API Requests",
      "Spring Boot Backend",
      "JWT Authentication and Business Logic",
      "PostgreSQL Database",
    ],

    metrics: [
      { value: "3", label: "User Roles" },
      { value: "REST", label: "API Architecture" },
      { value: "JWT", label: "Authentication" },
    ],

    screenshots: [
      {
        src: "/projects/project1.png",
        caption: "AssignmentService application overview",
      },
    ],
  },

  // ==========================================
  // 02. BANK MARKETING PREDICTION
  // ==========================================

  "bank-marketing-prediction": {
    tagline:
      "Machine learning-powered customer prioritization for bank marketing campaigns.",

    projectType: "Group Project",

    problem:
      "Bank call centres need to identify customers who are most likely to subscribe to a term deposit instead of contacting every customer without prioritization.",

    solution:
      "A machine learning-based prediction and call planning application that estimates customer subscription likelihood and organizes customers into ten priority groups.",

    features: [
      "Term deposit subscription prediction",
      "Customer priority ranking",
      "Feature engineering and preprocessing",
      "Customer classification into 10 priority groups",
      "Interactive Streamlit application",
      "Demo customer predictions",
      "Bulk CSV upload",
    ],

    contributions: [
      "Performed feature engineering and data preprocessing.",
      "Created 8 new features from the original dataset.",
      "Reduced 68 encoded columns to 30 informative features.",
      "Deployed the interactive Streamlit application.",
    ],

    workflow: [
      "UCI Bank Marketing Dataset",
      "Data Preprocessing",
      "Feature Engineering",
      "Feature Selection",
      "Machine Learning Prediction",
      "Customer Priority Ranking",
      "Streamlit Application",
    ],

    metrics: [
      { value: "45,211", label: "Dataset Records" },
      { value: "8", label: "Engineered Features" },
      { value: "68 → 30", label: "Feature Reduction" },
      { value: "10", label: "Priority Groups" },
    ],

    screenshots: [
      {
        src: "/projects/project10.png",
        caption: "Bank marketing prediction and call planner",
      },
    ],
  },

  // ==========================================
  // 03. DOG BREED CLASSIFIER
  // ==========================================

  "dog-breed-classifier": {
    tagline:
      "Deep learning-based dog breed recognition using MobileNetV2 transfer learning.",

    problem:
      "Identifying dog breeds from images can be challenging because different breeds may share similar visual characteristics.",

    solution:
      "A convolutional neural network-based image classification system that uses transfer learning and data augmentation to distinguish between five dog breeds.",

    features: [
      "Image-based dog breed classification",
      "MobileNetV2 transfer learning",
      "Convolutional neural network architecture",
      "Image preprocessing",
      "Data augmentation",
      "Support for five dog breeds",
    ],

    contributions: [],

    workflow: [
      "Labeled Image Dataset",
      "Image Preprocessing",
      "Data Augmentation",
      "MobileNetV2 Transfer Learning",
      "Model Training and Evaluation",
      "Dog Breed Classification",
    ],

    metrics: [
      { value: "92%", label: "Model Accuracy" },
      { value: "926", label: "Labeled Images" },
      { value: "5", label: "Dog Breeds" },
    ],

    screenshots: [
      {
        src: "/projects/project3.png",
        caption: "Dog breed classification application",
      },
    ],
  },

  // ==========================================
  // 04. E-LIBRARY MOBILE APP
  // ==========================================

  "e-library-mobile-app": {
    tagline:
      "A cross-platform mobile application for digital library management.",

    problem:
      "Traditional library management processes can make browsing, borrowing, returning, and tracking books inconvenient for users.",

    solution:
      "A cross-platform mobile application that provides digital access to library collections and supports borrowing, returning, reading progress, and administrative inventory management.",

    features: [
      "Cross-platform mobile interface",
      "User authentication",
      "Book browsing and searching",
      "Book filtering",
      "Digital checkout and return",
      "Reading progress tracking",
      "Administrative inventory dashboard",
    ],

    contributions: [],

    workflow: [
      "React Native Mobile Application",
      "Node.js and Express Backend",
      "JWT Authentication",
      "Library Management Logic",
      "MongoDB Database",
    ],

    metrics: [
      { value: "Mobile", label: "Application Type" },
      { value: "JWT", label: "Authentication" },
      { value: "NoSQL", label: "Database Type" },
    ],

    screenshots: [
      {
        src: "/projects/project4.png",
        caption: "E-Library mobile application interface",
      },
    ],
  },

  // ==========================================
  // 05. NASA APOD GALLERY
  // ==========================================

  "nasa-apod-gallery": {
    tagline:
      "An astronomy media gallery powered by NASA's Astronomy Picture of the Day API.",

    problem:
      "Astronomy enthusiasts need a convenient interface to explore astronomy images and videos while maintaining an organized collection of retrieved media.",

    solution:
      "An ASP.NET Core MVC application that retrieves astronomy media from NASA's APOD API and stores records in SQL Server using raw ADO.NET.",

    features: [
      "NASA APOD API integration",
      "Astronomy image and video display",
      "SQL Server database storage",
      "Raw ADO.NET database operations",
      "Duplicate record prevention",
      "Parameterized SQL queries",
      "Responsive Bootstrap gallery",
    ],

    contributions: [],

    workflow: [
      "ASP.NET Core MVC Application",
      "NASA APOD API Request",
      "Astronomy Data Retrieval",
      "Duplicate Validation",
      "ADO.NET Database Operations",
      "SQL Server Storage",
      "Responsive Gallery Display",
    ],

    metrics: [
      { value: "MVC", label: "Architecture" },
      { value: "ADO.NET", label: "Data Access" },
      { value: "REST", label: "API Integration" },
    ],

    screenshots: [
      {
        src: "/projects/project7.png",
        caption: "NASA Astronomy Picture of the Day gallery",
      },
    ],
  },

  // ==========================================
  // 06. CI/CD PIPELINE
  // ==========================================

  
"cicd-pipeline-aws": {
  tagline:
    "Build, customize and deploy websites through a real automated CI/CD pipeline.",

  problem:
    "Learning DevOps and CI/CD can be challenging for beginners because it requires configuring multiple tools, managing servers, understanding deployment workflows, and connecting different technologies.",

  solution:
    "PipelineLab provides an interactive, cloud-hosted learning environment where users can create websites, trigger real automated deployments, monitor pipeline execution, and publish their websites through Oracle Cloud without manually configuring the underlying infrastructure.",

  features: [
    "Drag-and-drop website builder using GrapesJS.",
    "HTML and CSS code editor using Monaco Editor.",
    "Personal user accounts and saved website workspaces.",
    "Automated GitHub commits and Jenkins pipeline execution.",
    "Live pipeline monitoring with automatic status updates.",
    "Deployment stage inspection and execution details.",
    "Deployment history with Git commits and Jenkins build numbers.",
    "Public HTTPS website publishing on Oracle Cloud.",
    "Docker-based application containerization.",
    "SonarQube application source code analysis.",
    "Integrated visual and code editing experience.",
    "Public website URL sharing.",
  ],

  contributions: [],

  workflow: [
    "Create a website using the visual builder or HTML and CSS editor.",
    "Apply changes and select Save & Deploy.",
    "Automatically commit website files to GitHub.",
    "Trigger the Jenkins deployment pipeline.",
    "Check out, validate and package website files.",
    "Archive deployment artifacts.",
    "Publish the website to Oracle Cloud.",
    "Access the published website through a public HTTPS URL.",
    "Monitor pipeline execution and review deployment history.",
  ],

  metrics: [
    {
      value: "2.0",
      label: "Application Version",
    },
    {
      value: "2",
      label: "CI/CD Workflows",
    },
    {
      value: "10",
      label: "Passing Authentication Tests",
    },
    {
      value: "HTTPS",
      label: "Cloud Website Publishing",
    },
  ],

  screenshots: [
    {
      src: "/projects/project6.png",
      caption:
        "PipelineLab 2.0 — Interactive CI/CD Playground",
    },
  ],
},


  // ==========================================
  // 07. IPO PROFITABILITY PREDICTION
  // ==========================================

  "ipo-profitability-prediction": {
    tagline:
      "Neural network-based prediction of IPO listing-day profitability.",

    problem:
      "IPO listing-day profitability is influenced by multiple financial, market, and macroeconomic factors, making prediction challenging.",

    solution:
      "A five-layer feedforward neural network that analyzes historical IPO data and relevant financial indicators to predict listing-day profitability.",

    features: [
      "Historical IPO data analysis",
      "Financial feature preprocessing",
      "Feedforward neural network",
      "Technical indicator analysis",
      "Market sentiment inputs",
      "Macroeconomic feature inputs",
      "Listing profitability prediction",
    ],

    contributions: [],

    workflow: [
      "Historical IPO Dataset",
      "Data Preprocessing",
      "Financial Feature Preparation",
      "Neural Network Training",
      "Model Evaluation",
      "Profitability Prediction",
    ],

    metrics: [
      { value: "87%", label: "Model Accuracy" },
      { value: "318", label: "Historical IPOs" },
      { value: "5", label: "Network Layers" },
      { value: "2015–2023", label: "Dataset Period" },
    ],

    screenshots: [
      {
        src: "/projects/project2.png",
        caption: "IPO profitability prediction project",
      },
    ],
  },

  // ==========================================
  // 08. REAL-TIME CHAT APPLICATION
  // ==========================================

  "real-time-chat-application": {
    tagline:
      "A responsive messaging platform with real-time communication.",

    problem:
      "Traditional request-response communication is not ideal for instant messaging applications that require immediate message delivery and live interaction.",

    solution:
      "A real-time chat application using WebSocket-based communication through Socket.io, with room-based messaging and persistent message storage.",

    features: [
      "Real-time messaging",
      "Room-based communication",
      "User authentication",
      "Persistent message storage",
      "Typing indicators",
      "Responsive mobile and desktop interface",
    ],

    contributions: [],

    workflow: [
      "React Chat Interface",
      "Socket.io Communication",
      "Node.js Backend",
      "Message Processing",
      "MongoDB Message Storage",
      "Real-Time Message Delivery",
    ],

    metrics: [
      { value: "Real-Time", label: "Communication" },
      { value: "Socket.io", label: "Messaging Technology" },
      { value: "NoSQL", label: "Message Storage" },
    ],

    screenshots: [
      {
        src: "/projects/project5.png",
        caption: "Real-time chat application interface",
      },
    ],
  },

  // ==========================================
  // 09. RETAIL BANKING DWBI
  // ==========================================

  "retail-banking-dwbi": {
    tagline:
      "An end-to-end banking data warehouse and business intelligence solution.",

    problem:
      "Raw banking transaction and loan data can be difficult to analyze efficiently without structured data integration, transformation, and reporting.",

    solution:
      "A dimensional data warehouse that integrates banking data through ETL pipelines and provides analytical insights through SQL data marts and interactive Power BI dashboards.",

    features: [
      "ETL data integration pipelines",
      "Dimensional data warehouse",
      "Transaction and loan fact tables",
      "Incremental data loading",
      "SQL-based analytical data marts",
      "Data validation and reconciliation",
      "Interactive Power BI dashboards",
      "Financial and regional performance analysis",
    ],

    contributions: [],

    workflow: [
      "Czech Financial Dataset",
      "Data Extraction",
      "Data Transformation and Validation",
      "Dimensional Data Warehouse",
      "SQL Data Marts",
      "Power BI Dashboards",
      "Business Intelligence Insights",
    ],

    metrics: [
      { value: "ETL", label: "Data Integration" },
      { value: "2", label: "Fact Table Types" },
      { value: "Power BI", label: "Visualization" },
    ],

    screenshots: [
      {
        src: "/projects/project8.png",
        caption: "Retail banking data warehouse and BI solution",
      },
    ],
  },

  // ==========================================
  // 10. NEXTGENEDU AI
  // ==========================================

  "nextgenedu-ai": {
    tagline:
      "Data-driven university admission analysis and applicant decision support.",

    problem:
      "University admission decisions involve multiple applicant characteristics, making consistent evaluation and shortlisting challenging.",

    solution:
      "A statistical analysis and predictive decision-support application that combines analytical models, applicant ranking, interactive visualizations, and configurable shortlisting.",

    features: [
      "Statistical hypothesis testing",
      "Regression model comparison",
      "Principal component regression",
      "Naive Bayes classification",
      "Individual applicant predictions",
      "Bulk CSV upload",
      "Adjustable feature weights",
      "Applicant ranking and shortlisting",
      "Radar profile visualizations",
      "Downloadable analytical reports",
    ],

    contributions: [],

    workflow: [
      "Graduate Applicant Dataset",
      "Data Preparation",
      "Statistical Analysis",
      "Predictive Model Comparison",
      "Applicant Prediction",
      "Ranking and Shortlisting",
      "Interactive R Shiny Application",
    ],

    metrics: [
      { value: "400", label: "Applicant Records" },
      { value: "PCA", label: "Analytical Technique" },
      { value: "R Shiny", label: "Application Framework" },
    ],

    screenshots: [
      {
        src: "/projects/project9.png",
        caption: "NEXTGENEDU AI admission analysis application",
      },
    ],
  },

    // ==========================================
  // 10. football-analysis AI
  // ==========================================
  
"football-analysis-yolo": {
  tagline:
    "AI-powered football match analysis using deep learning and computer vision.",

  problem:
    "Manual football match analysis is time-consuming and requires significant effort to track players, identify teams, measure movement, and analyze ball possession.",

  solution:
    "A computer vision pipeline that processes football match footage using YOLO object detection, ByteTrack tracking, and machine learning techniques to generate annotated match analysis videos.",

  features: [
    "Football player, referee and ball detection.",
    "Multi-object tracking using ByteTrack.",
    "Automatic team classification using K-Means clustering.",
    "Player tracking ID annotations.",
    "Ball possession analysis.",
    "Camera movement estimation and correction.",
    "Perspective transformation.",
    "Player speed and distance estimation.",
    "Annotated football video generation.",
  ],

  contributions: [],

  workflow: [
    "Load the input football match video.",
    "Detect players, referees and the ball using YOLO.",
    "Track detected objects using ByteTrack.",
    "Classify players into teams using K-Means clustering.",
    "Estimate and compensate for camera movement.",
    "Apply perspective transformation.",
    "Estimate player speed and distance.",
    "Analyze team ball possession.",
    "Generate the annotated output video using OpenCV.",
  ],

  metrics: [
    {
      value: "YOLO",
      label: "Object Detection",
    },
    {
      value: "ByteTrack",
      label: "Object Tracking",
    },
    {
      value: "K-Means",
      label: "Team Classification",
    },
    {
      value: "OpenCV",
      label: "Video Processing",
    },
  ],

  screenshots: [
    {
      src: "/projects/project11.png",
      caption: "AI Football Analysis System",
    },
  ],

  
video: {
  title: "Football Analysis — Output Demonstration",
  description:
    "Watch the processed football match featuring AI-powered player detection, object tracking, team classification, ball possession, speed and distance estimation.",
  src: "https://res.cloudinary.com/pmshynxr/video/upload/v1797139625/Output_Video_Phase10_Speed_And_Distance.mp4",
  poster: "/projects/project11.png",
  type: "video/mp4",
},

},


};

// Retrieve extended information for a project
export const getProjectDetails = (slug) => {
  return projectDetails[slug] || null;
};
