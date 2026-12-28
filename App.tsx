
import React, { useState, useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { 
    CodeIcon, BrainIcon, WrenchIcon, UsersIcon, MailIcon, PhoneIcon, LinkedInIcon, GithubIcon, ExternalLinkIcon, BriefcaseIcon, BookOpenIcon, MessageSquareIcon, ArrowRightIcon,
    PythonIcon, DatabaseIcon, GitIcon, DockerIcon, AWSIcon, LightbulbIcon, UsersGroupIcon, ChartBarIcon, TensorFlowIcon, PyTorchIcon, SparkIcon, CertificateIcon, ExcelIcon, XIcon, FileTextIcon,
    MenuIcon, ActivityIcon, CheckCircleIcon, HammerIcon, LeetCodeIcon, TrophyIcon, CoffeeIcon, ClockIcon, ZapIcon, HackerRankIcon, LocationIcon, SendIcon, SpinnerIcon
} from './components/Icons';

const GITHUB_PROFILE_URL = 'https://github.com/SrujanKindikeri';

// --- TYPE DEFINITIONS ---
interface ProjectType {
    date: string;
    title: string;
    category: string;
    status: 'Live' | 'Completed' | 'Working';
    description: string[];
    detailedDescription: string;
    highlights: string[];
    tags: string[];
    technologies: string[];
    liveDemoUrl: string;
    codeUrl: string;
    challenges: string[];
    solutions: {
        description: string;
        resource?: {
            label: string;
            url: string;
        }
    }[];
}

interface SkillDetail {
    name: string;
    description: string;
    year: string;
    details: string;
}

interface AchievementType {
    title: string;
    description: string;
    date?: string;
    detailedDescription?: string;
    impact?: string;
    link?: string;
    category?: 'Featured' | 'Coding' | 'Certification' | 'Competition' | 'Leadership';
    image?: string;
    tags?: string[];
    credentialUrl?: string;
    credentialLabel?: string;
}

interface QualificationType {
    name: string;
    date: string;
    verifyUrl: string;
    imageUrl?: string;
    organization?: string;
    skills?: string[];
}

// --- DATA CONSTANTS ---

const skills = {
    languages: ["Python", "SQL", "Java"],
    backend: ["Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn"],
    tools: ["Jupyter Notebook", "Git", "VS Code", "PowerBI", "Tableau", "Excel"],
    softSkills: ["Problem-Solving", "Team Player", "Communication", "Storytelling", "Adaptability"]
};

const skillIcons: { [key: string]: React.ReactNode } = {
    // Languages
    Python: <PythonIcon className="w-4 h-4 text-blue-500" />,
    SQL: <DatabaseIcon className="w-4 h-4 text-indigo-500" />,
    Java: <CodeIcon className="w-4 h-4 text-red-500" />,
    // Data Science & ML
    Pandas: <ChartBarIcon className="w-4 h-4 text-indigo-800" />,
    NumPy: <DatabaseIcon className="w-4 h-4 text-blue-400" />,
    'Scikit-learn': <BriefcaseIcon className="w-4 h-4 text-orange-400" />,
    Matplotlib: <ChartBarIcon className="w-4 h-4 text-green-500" />,
    Seaborn: <ChartBarIcon className="w-4 h-4 text-blue-500" />,
    // Tools & Platforms
    'Jupyter Notebook': <BookOpenIcon className="w-4 h-4 text-orange-600" />,
    Git: <GitIcon className="w-4 h-4 text-red-500" />,
    'VS Code': <CodeIcon className="w-4 h-4 text-blue-500" />,
    PowerBI: <ChartBarIcon className="w-4 h-4 text-yellow-600" />,
    Tableau: <ChartBarIcon className="w-4 h-4 text-blue-600" />,
    Excel: <ExcelIcon className="w-4 h-4 text-green-700" />,
    // Soft Skills
    'Problem-Solving': <LightbulbIcon className="w-4 h-4 text-yellow-500" />,
    'Team Player': <UsersGroupIcon className="w-4 h-4 text-green-500" />,
    Communication: <MessageSquareIcon className="w-4 h-4 text-sky-500" />,
    Storytelling: <BookOpenIcon className="w-4 h-4 text-purple-500" />,
    Adaptability: <WrenchIcon className="w-4 h-4 text-gray-500" />,
};

const skillDetails: { [key: string]: SkillDetail } = {
    Python: {
        name: "Python",
        year: "1991",
        description: "High-level, general-purpose programming language.",
        details: "Created by Guido van Rossum, Python is known for its readability and versatility. It's the primary language for data science, machine learning, and web development due to its extensive ecosystem of libraries."
    },
    SQL: {
        name: "SQL",
        year: "1974",
        description: "Structured Query Language for managing relational databases.",
        details: "Developed at IBM, SQL is the standard language for interacting with relational database management systems. It's essential for data extraction, manipulation, and analysis."
    },
    Java: {
        name: "Java",
        year: "1995",
        description: "Class-based, object-oriented programming language.",
        details: "Developed by James Gosling at Sun Microsystems, Java is designed to have as few implementation dependencies as possible, following the 'write once, run anywhere' principle."
    },
    Pandas: {
        name: "Pandas",
        year: "2008",
        description: "Data manipulation and analysis library for Python.",
        details: "Created by Wes McKinney, Pandas provides high-performance, easy-to-use data structures like DataFrames, making it indispensable for data cleaning and preparation."
    },
    NumPy: {
        name: "NumPy",
        year: "2006",
        description: "Fundamental package for scientific computing with Python.",
        details: "NumPy provides support for large, multi-dimensional arrays and matrices, along with a collection of mathematical functions to operate on these arrays."
    },
    'Scikit-learn': {
        name: "Scikit-learn",
        year: "2007",
        description: "Machine learning library for Python.",
        details: "Built on NumPy, SciPy, and Matplotlib, Scikit-learn features various classification, regression, and clustering algorithms, and is designed to interoperate with NumPy and Pandas."
    },
    Matplotlib: {
        name: "Matplotlib",
        year: "2003",
        description: "Comprehensive library for creating static, animated, and interactive visualizations in Python.",
        details: "Created by John D. Hunter, it is the foundation for many other visualization libraries and provides a MATLAB-like interface for plotting."
    },
    Seaborn: {
        name: "Seaborn",
        year: "2014",
        description: "Statistical data visualization library based on Matplotlib.",
        details: "Seaborn provides a high-level interface for drawing attractive and informative statistical graphics, integrating closely with Pandas data structures."
    },
    'Jupyter Notebook': {
        name: "Jupyter Notebook",
        year: "2014",
        description: "Web-based interactive computing environment.",
        details: "Part of Project Jupyter, it allows users to create and share documents that contain live code, equations, visualizations, and narrative text."
    },
    Git: {
        name: "Git",
        year: "2005",
        description: "Distributed version control system.",
        details: "Created by Linus Torvalds, Git is used for tracking changes in source code during software development, allowing multiple developers to collaborate efficiently."
    },
    'VS Code': {
        name: "VS Code",
        year: "2015",
        description: "Streamlined code editor with support for development operations.",
        details: "Developed by Microsoft, Visual Studio Code is a highly extensible editor that supports almost every major programming language and has a massive extension marketplace."
    },
    PowerBI: {
        name: "PowerBI",
        year: "2011",
        description: "Business analytics service by Microsoft.",
        details: "It provides interactive visualizations and business intelligence capabilities with an interface simple enough for end users to create their own reports and dashboards."
    },
    Tableau: {
        name: "Tableau",
        year: "2003",
        description: "Visual analytics platform transforming the way we use data to solve problems.",
        details: "Tableau helps people see and understand data through powerful visual analytics, allowing for deep exploration and storytelling."
    },
    Excel: {
        name: "Excel",
        year: "1985",
        description: "Spreadsheet program featuring calculation, graphing tools, and pivot tables.",
        details: "A cornerstone of business data management, Excel is used globally for everything from simple lists to complex financial modeling."
    },
    'Problem-Solving': {
        name: "Problem-Solving",
        year: "N/A",
        description: "The process of finding solutions to difficult or complex issues.",
        details: "A core competency for any data scientist, involving analytical thinking, creativity, and the ability to break down complex problems into manageable parts."
    },
    'Team Player': {
        name: "Team Player",
        year: "N/A",
        description: "A person who plays or works well as a member of a team or group.",
        details: "Collaboration is key in data science projects, which often involve cross-functional teams of engineers, product managers, and stakeholders."
    },
    Communication: {
        name: "Communication",
        year: "N/A",
        description: "The successful conveying or sharing of ideas and feelings.",
        details: "The ability to explain complex technical findings to non-technical audiences is crucial for driving data-informed decision-making."
    },
    Storytelling: {
        name: "Storytelling",
        year: "N/A",
        description: "The activity of telling or writing stories.",
        details: "In data science, this means weaving data and visualizations into a compelling narrative that highlights insights and recommendations."
    },
    Adaptability: {
        name: "Adaptability",
        year: "N/A",
        description: "The quality of being able to adjust to new conditions.",
        details: "The tech landscape changes rapidly; being able to learn new tools and methodologies quickly is a vital skill."
    }
};

const projects: ProjectType[] = [
    {
        date: "JUN 2026",
        title: "CampusRules AI (RAG)",
        category: "Artificial Intelligence",
        status: 'Working',
        description: [
            "An AI-powered campus assistant built using Retrieval-Augmented Generation (RAG).",
            "Answers questions from official academic regulations and campus documents through semantic search and vector retrieval."
        ],
        detailedDescription: "An AI-powered campus assistant built using Retrieval-Augmented Generation (RAG). It answers questions using official academic regulations, hostel rules, examination policies, and campus documents through semantic search and vector retrieval.",
        highlights: ["RAG Architecture", "LangChain", "Vector Database", "Semantic Search", "Source Citation", "Document Upload Portal", "Admin Dashboard", "Authentication"],
        tags: ['AI'],
        technologies: ['Python', 'Django', 'PostgreSQL', 'LangChain', 'FAISS', 'Gemini API', 'Docker'],
        liveDemoUrl: '#',
        codeUrl: GITHUB_PROFILE_URL,
        challenges: [
            "Building accurate semantic retrieval over heterogeneous campus documents.",
            "Ensuring responses cite correct source documents with high precision.",
            "Designing a scalable admin portal for document ingestion and management."
        ],
        solutions: [
            { description: "Used FAISS vector database with LangChain for efficient similarity search over embedded document chunks." },
            { description: "Implemented source citation by tracking chunk provenance through the retrieval pipeline." },
            { description: "Built a Django-based admin dashboard with authentication for secure document uploads." }
        ]
    },
    {
        date: "NOV 2025",
        title: "CampusHub",
        category: "Full Stack",
        status: 'Working',
        description: [
            "Built a unified system for easy access to semester-wise subjects and practice resources.",
            "Developed an intuitive platform for viewing and downloading PDFs, PPTs, and Docs."
        ],
        detailedDescription: "Students needed a single, organized platform to access study materials and coding practice instead of using multiple scattered sources. I developed an intuitive platform with subject-wise organization and admin upload functionality to improve accessibility and learning efficiency.",
        highlights: ["Study Material Hub", "Semester-wise Navigation", "PDF & Doc Viewer", "Admin Upload Portal", "Resource Search", "Mobile Responsive", "Firebase Auth", "Real-time Database"],
        tags: ['Full Stack'],
        technologies: ['HTML', 'CSS', 'JavaScript', 'Firebase'],
        liveDemoUrl: 'https://student-studio-v1.web.app/',
        codeUrl: 'https://github.com/SrujanKindikeri/student-studio',
        challenges: [
            "Organizing a large volume of scattered academic resources into a coherent structure.",
            "Implementing a secure and efficient admin upload functionality.",
            "Ensuring a smooth user experience for navigating complex semester-wise content."
        ],
        solutions: [
            { description: "Leveraged Firebase for real-time data management and secure file storage." },
            { description: "Designed a hierarchical navigation system based on semesters and subjects." },
            { description: "Implemented a responsive UI to ensure accessibility across different devices." }
        ]
    },

    {
        date: "JUL 2025",
        title: "AI-Based Subjective Exam Evaluation",
        category: "Artificial Intelligence",
        status: 'Working',
        description: [
            "Developed an automated answer evaluation system using the Gemini API.",
            "Reduced evaluation effort and delivered consistent scoring with clear feedback."
        ],
        detailedDescription: "This project involved building an automated system to support teachers in evaluating subjective answers. Using the Gemini API, the system analyzes, compares, and evaluates student responses against sample answers, generating scores and meaningful improvement feedback.",
        highlights: ["Gemini API Integration", "Rubric-based Scoring", "Automated Feedback", "Teacher Review Mode", "PDF Upload", "Batch Evaluation", "Score Analytics", "Flask Backend"],
        tags: ['AI'],
        technologies: ['Gemini API', 'Python', 'Flask'],
        liveDemoUrl: '#',
        codeUrl: 'https://github.com/SrujanKindikeri/ai-exam-evaluation',
        challenges: [
            "Ensuring fair and consistent scoring for subjective, open-ended answers.",
            "Integrating the Gemini API for complex text analysis and comparison.",
            "Providing actionable and constructive feedback to students automatically."
        ],
        solutions: [
            { description: "Prompt engineered the Gemini model to follow specific grading rubrics and provide structured feedback." },
            { description: "Built a Flask-based backend to handle document uploads and API interactions efficiently." },
            { description: "Implemented a review system for teachers to adjust AI-generated results when necessary." }
        ]
    },

    {
        date: "DEC 2025",
        title: "Bike Rental Demand Forecasting",
        category: "Machine Learning",
        status: 'Live',
        description: [
            "Built a reliable model to predict hourly and daily bike rental demand using historical data.",
            "Achieved strong prediction accuracy with ensemble models, enabling better fleet planning."
        ],
        detailedDescription: "Bike rental services faced difficulty in planning fleet distribution due to fluctuating demand influenced by time, weather, and seasonal factors. I cleaned and engineered features, analyzed operational factors, and trained multiple machine learning models, including ensemble methods, to achieve high accuracy.",
        highlights: ["Demand Forecasting", "Feature Engineering", "Ensemble Models", "EDA", "Streamlit Dashboard", "Weather Analysis", "Seasonal Trends", "Model Evaluation"],
        tags: ['Machine Learning'],
        technologies: ['Scikit-learn', 'Pandas', 'Matplotlib', 'Seaborn'],
        liveDemoUrl: 'https://bike-rental-forecast.streamlit.app/',
        codeUrl: 'https://github.com/SrujanKindikeri/bike-rental-demand-forecasting',
        challenges: [
            "Fluctuating demand influenced by unpredictable weather and seasonal factors.",
            "Engineering features that capture the temporal nature of bike rentals.",
            "Selecting and tuning ensemble models for optimal performance."
        ],
        solutions: [
            { description: "Performed extensive EDA to understand the impact of weather and holidays on rental patterns." },
            { description: "Implemented feature engineering to capture peak hours and seasonal trends." },
            { description: "Utilized ensemble methods like Random Forest and Gradient Boosting to improve prediction stability." }
        ]
    },
    {
        date: "NOV 2024",
        title: "Tableau Univariate & Bivariate Analysis Dashboard",
        category: "Data Visualization",
        status: 'Completed',
        description: [
            "Built an interactive Tableau dashboard to perform Univariate and Bivariate Analysis on a real-world dataset.",
            "Visualized distributions, correlations, and trends using dynamic charts and filters for actionable business insights."
        ],
        detailedDescription: "An interactive Tableau dashboard designed to perform Exploratory Data Analysis (EDA) through Univariate and Bivariate visualizations. The project explores data distributions, identifies relationships between variables, and generates actionable insights using dynamic filters, profit analysis charts, and comparative visual analytics — all built on a CSV dataset processed in Excel.",
        highlights: ["Univariate Analysis", "Bivariate Analysis", "Interactive Filters", "Profit Analysis", "Trend Identification", "Dashboard Design", "EDA", "Data Storytelling"],
        tags: ['Data Visualization'],
        technologies: ['Tableau', 'Excel'],
        liveDemoUrl: 'https://public.tableau.com/views/UnivariateandBivariate_17326257462040/Dashboard1',
        codeUrl: 'https://github.com/SrujanKindikeri/Tableau-Univariate-Bivariate-Analysis',
        challenges: [
            "Designing a single dashboard that clearly communicates both univariate distributions and bivariate relationships without overwhelming the viewer.",
            "Handling a raw CSV dataset with inconsistencies and preparing it for clean visual exploration.",
            "Making the dashboard interactive and intuitive for non-technical business stakeholders."
        ],
        solutions: [
            { description: "Structured the dashboard into logical sections — summary, profit analysis, and comparative sheets — for progressive data exploration." },
            { description: "Preprocessed and cleaned the dataset in Excel before connecting it to Tableau for analysis." },
            { description: "Used dynamic filters and tooltips to allow users to drill down into specific segments without cluttering the main view." }
        ]
    },
    {
        date: "APR 2024",
        title: "Disk Scheduling Simulator",
        category: "Data Engineering",
        status: 'Completed',
        description: [
            "Developed a GUI-based simulator for FCFS, SSTF, SCAN, and C-SCAN algorithms.",
            "Created real-time visualizations for head movement and seek time."
        ],
        detailedDescription: "Disk scheduling algorithms are often difficult to understand through theory alone. This simulator visually explains different algorithms and their execution behavior, making complex OS concepts easier to understand through interactive charts and real-time flow visualizations.",
        highlights: ["FCFS Algorithm", "SSTF Algorithm", "SCAN Algorithm", "C-SCAN Algorithm", "Real-time Visualization", "Seek Time Analysis", "Interactive GUI", "Head Movement Charts"],
        tags: ['Data Engineering'],
        technologies: ['Python', 'Tkinter', 'Matplotlib'],
        liveDemoUrl: 'https://srujankindikeri.github.io/disk-scheduling-simulator/',
        codeUrl: 'https://github.com/SrujanKindikeri/disk-scheduling-simulator',
        challenges: [
            "Translating abstract scheduling logic into accurate visual representations.",
            "Handling real-time updates to charts as the simulation progresses.",
            "Ensuring the GUI remains responsive during intensive calculations."
        ],
        solutions: [
            { description: "Used Matplotlib's animation capabilities to show head movement dynamically." },
            { description: "Implemented a modular architecture to easily switch between different scheduling algorithms." },
            { description: "Optimized the simulation logic to provide immediate feedback on seek time and execution flow." }
        ]
    },
    {
        date: "JUL 2025",
        title: "Tableau Home Price Analysis Dashboard",
        category: "Data Visualization",
        status: 'Completed',
        description: [
            "Built an interactive Tableau dashboard to analyze home price trends using real estate datasets.",
            "Visualized price distributions, regional comparisons, and market trends through histograms, maps, and line charts."
        ],
        detailedDescription: "An interactive Tableau dashboard that analyzes home price data to uncover market trends, regional pricing patterns, and key property features influencing value. The project demonstrates end-to-end data visualization skills — from data preparation to publishing insightful, filterable dashboards.",
        highlights: ["Interactive Filters", "Price Distribution", "Regional Heatmap", "Trend Analysis", "Property Features", "Market Comparison", "Dynamic Charts", "Tableau Public"],
        tags: ['Data Visualization'],
        technologies: ['Tableau', 'Excel', 'Data Analysis'],
        liveDemoUrl: '#',
        codeUrl: 'https://github.com/SrujanKindikeri/Tableau-Home-Price-Analysis-Dashboard',
        challenges: [
            "Cleaning and structuring raw real estate data for effective visualization.",
            "Designing an intuitive dashboard layout that highlights key pricing insights.",
            "Balancing visual complexity with clarity for non-technical audiences."
        ],
        solutions: [
            { description: "Preprocessed the dataset to handle missing values and standardize price and location fields." },
            { description: "Used Tableau's calculated fields and filters to enable dynamic, user-driven exploration." },
            { description: "Applied best practices in dashboard design — consistent color encoding, clear labels, and logical layout." }
        ]
    }
];

const allTags = ['All', 'AI', 'Full Stack', 'Data Engineering', 'Machine Learning', 'Data Visualization'];

interface EducationType {
    /** Display label shown in the top-left of the card, e.g. "Aug 2023 – Present" */
    period: string;
    /** Short degree name, e.g. "Bachelor of Technology" */
    degree: string;
    /** Full branch / specialisation */
    field: string;
    institution: string;
    location: string;
    status: 'Pursuing' | 'Completed';
    coursework?: string[];
    /** Numeric value for the metric badge, e.g. "6.90" or "95.1%" */
    metricValue: string;
    /** Label below the metric value, e.g. "CGPA / 10" or "Percentage" */
    metricLabel: string;
    /** Optional extra note inside the badge, e.g. "3rd Year" */
    metricNote?: string;
}

const education: EducationType[] = [
    {
        period: "Aug 2023 – Present",
        degree: "Bachelor of Technology (Hons.)",
        field: "Computer Science & Engineering (Data Science & Data Engineering)",
        institution: "Lovely Professional University",
        location: "Punjab, India",
        status: "Pursuing",
        metricValue: "7.07",
        metricLabel: "CGPA / 10",
        metricNote: "3rd Year",
        coursework: ["Python", "SQL", "Machine Learning", "Data Science", "AI", "Big Data", "DBMS"],
    },
    {
        period: "June 2021 – April 2023",
        degree: "Intermediate (Class XII)",
        field: "Science – Mathematics, Physics, Chemistry",
        institution: "Narayana Junior College",
        location: "Hyderabad, Telangana",
        status: "Completed",
        metricValue: "71%",
        metricLabel: "Percentage",
        coursework: ["Mathematics", "Physics", "Chemistry"],
    },
    {
        period: "June 2020 – April 2021",
        degree: "Matriculation (Class X)",
        field: "General Studies",
        institution: "Narayana School",
        location: "Hyderabad, Telangana",
        status: "Completed",
        metricValue: "99%",
        metricLabel: "Percentage",
        coursework: ["Mathematics", "Science", "English", "Social Studies"],
    },
];

const qualifications: QualificationType[] = [
    { 
        name: "The Bits and Bytes of Computer Networking", 
        date: "AUG 2025",
        organization: "Google / Coursera",
        skills: ["Networking", "TCP/IP", "DNS", "VPN"],
        verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/GOOGLE-NETWORKING',
    },
    { 
        name: "Python for Data Science, AI & Development", 
        date: "NOV 2025",
        organization: "IBM / Coursera",
        skills: ["Python", "Data Science", "AI", "NumPy", "Pandas"],
        verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/IBM-PYTHON',
    },
    { 
        name: "Operating Systems and You: Becoming a Power User", 
        date: "SEP 2024",
        organization: "Google / Coursera",
        skills: ["Linux", "Windows", "File Systems", "Bash"],
        verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/GOOGLE-OS',
    },
];

const achievements: AchievementType[] = [
    {
        title: "Solved 100+ DSA Problems",
        description: "Solved over 100 problems across LeetCode and other coding platforms, strengthening algorithms, data structures, and analytical problem-solving skills.",
        category: "Featured",
        tags: ["DSA", "Algorithms", "LeetCode"],
        image: "https://assets.leetcode.com/static_assets/public/webpack_bundles/images/logo-dark.e99485d9b.svg",
    },
    {
        title: "Volunteered with Dhruvansh NGO",
        description: "Volunteered with Dhruvansh NGO on lake conservation and cleanliness drives, contributing to environmental awareness and community impact.",
        date: "July 2024",
        category: "Leadership",
        tags: ["Volunteering", "Environment", "Community"],
    },
];

const lifeFlowFeatures = [
    "Smart Task & Project Management",
    "Notes and Personal Knowledge Management",
    "Habit Tracking and Progress Monitoring",
    "Expense and Money Tracking",
    "Analytics and Productivity Insights",
    "Cross-Platform Support (Web, Windows & Android)",
    "Offline-First Data Synchronization"
];

// ── Internships & Professional Training data ──────────────────────────────────

interface TrainingType {
    id: string;
    title: string;
    organization: string;
    duration: string;
    status: 'learning' | 'completed' | 'upcoming';
    logo: string;          // emoji or short text used as avatar
    skills: string[];
    description: string;
    achievements: string[];
    certificate?: string;  // URL or undefined
}

const trainings: TrainingType[] = [
    {
        id: 'ai-exam-eval',
        title: 'AI-Based Subjective Exam Evaluation System',
        organization: 'Summer Training Project',
        duration: 'July 2025',
        status: 'completed',
        logo: '🤖',
        skills: ['Gemini API', 'Python', 'Flask'],
        description:
            'Built an automated answer evaluation system using Python and Flask, integrating the Gemini API to assess 100+ student responses per session, improving scoring consistency by ~30–40% compared to manual evaluation.',
        achievements: [
            'Built an automated answer evaluation system using Python and Flask, integrating the Gemini API to assess 100+ student responses per session',
            'Improved scoring consistency by ~30–40% compared to manual evaluation',
            'Designed a structured workflow for teachers and students, reducing manual grading effort by ~60%',
            'Generated instant scores and feedback, enabling faster evaluation cycles and improved learning outcomes',
        ],
        certificate: 'https://github.com/SrujanKindikeri/ai-exam-evaluation',
    },
    {
        id: 'pathshala-dsa',
        title: 'DSA & Problem Solving using Java (Industrial Training)',
        organization: 'Programming Pathshala / LPU Mentorship',
        duration: 'Jan 2026 – Feb 2026',
        status: 'completed',
        logo: '☕',
        skills: ['Java', 'DSA', 'Problem Solving', 'OOP', 'Collections Framework'],
        description:
            'An intensive industrial training program focused on mastering data structures and algorithms using Java. Covered arrays, linked lists, trees, graphs, dynamic programming, and OOP principles with a problem-solving-first approach under LPU mentorship.',
        achievements: [
            'Solved 80+ DSA problems spanning arrays, trees, graphs, and DP',
            'Completed all module projects and submitted assignments on time',
            'Applied OOP design patterns to build structured Java solutions',
            `Mentored by industry professionals aligned with LPU's training cell`,
        ],
        certificate: '#',
    },

];

// ── CV / Resume document selector data ───────────────────────────────────────

const CV_ACTIVE_KEY = 'portfolio_active_cv';

interface CVOption {
    id: string;
    label: string;
    description: string;
    icon: string;
    status: 'available' | 'coming-soon' | 'unavailable';
    viewUrl: string;
    downloadUrl: string;
    downloadFilename: string;
}

const cvOptions: CVOption[] = [
    {
        id: 'general',
        label: 'General Resume',
        description: 'Broad-purpose resume covering all technical roles.',
        icon: '✅',
        status: 'available',
        viewUrl: 'https://drive.google.com/file/d/1nKMPMjc-ed7IqBqzAEQxbbJh1li6zXzc/view?usp=sharing',
        downloadUrl: 'https://drive.google.com/uc?export=download&id=1nKMPMjc-ed7IqBqzAEQxbbJh1li6zXzc',
        downloadFilename: 'Kindikeri_Srujan_Kumar_Reddy_Resume.pdf',
    },
    {
        id: 'datascience',
        label: 'Data Science Resume',
        description: 'Tailored for ML / Data Science / AI roles.',
        icon: '✅',
        status: 'available',
        viewUrl: 'https://drive.google.com/file/d/1nKMPMjc-ed7IqBqzAEQxbbJh1li6zXzc/view?usp=sharing',
        downloadUrl: 'https://drive.google.com/uc?export=download&id=1nKMPMjc-ed7IqBqzAEQxbbJh1li6zXzc',
        downloadFilename: 'Kindikeri_Srujan_Kumar_Reddy_DataScience_Resume.pdf',
    },
    {
        id: 'ml',
        label: 'Machine Learning Resume',
        description: 'Focused on deep learning, model deployment & research.',
        icon: '🤖',
        status: 'coming-soon',
        viewUrl: '#',
        downloadUrl: '#',
        downloadFilename: '',
    },
    {
        id: 'android',
        label: 'Android Development Resume',
        description: 'Highlights mobile app development and Android skills.',
        icon: '📱',
        status: 'coming-soon',
        viewUrl: '#',
        downloadUrl: '#',
        downloadFilename: '',
    },
    {
        id: 'software',
        label: 'Software Development Resume',
        description: 'Covers algorithms, data structures and engineering fundamentals.',
        icon: '💻',
        status: 'coming-soon',
        viewUrl: '#',
        downloadUrl: '#',
        downloadFilename: '',
    },
];

const getActiveCV = (): CVOption => {
    const savedId = localStorage.getItem(CV_ACTIVE_KEY);
    return cvOptions.find(c => c.id === savedId && c.status === 'available') ?? cvOptions[0];
};

const contactDetails = [
    { icon: <MailIcon />, title: "EMAIL", value: "kindikerisr@gmail.com", href: "mailto:kindikerisr@gmail.com" },
    { icon: <PhoneIcon />, title: "PHONE", value: "+91-9640404455", href: "tel:+919640404455" },
    { icon: <LinkedInIcon />, title: "LINKEDIN", value: "View Professional Profile", href: "https://www.linkedin.com/in/kindiekri-srujan/" },
    { icon: <GithubIcon />, title: "GITHUB", value: "Explore the Codebase", href: GITHUB_PROFILE_URL }
];


// --- REUSABLE COMPONENTS ---

const SkillCard: React.FC<{ icon: React.ReactNode; title: string; skills: string[]; onSkillClick: (skill: string) => void; }> = ({ icon, title, skills, onSkillClick }) => (
    <div className="bg-white p-6 md:p-8 rounded-3xl border border-[#E5E7EB] shadow-sm hover:shadow-md hover:-translate-y-1.5 transition-all duration-300 group">
        <div className="flex items-center justify-center w-12 h-12 md:w-14 md:h-14 bg-indigo-100 rounded-2xl mb-4 md:mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">{icon}</div>
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-4">{title}</h3>
        <div className="flex flex-wrap gap-2">
            {skills.map(skill => (
                <button 
                    key={skill} 
                    onClick={() => onSkillClick(skill)}
                    aria-haspopup="dialog"
                    aria-label={`Learn more about ${skill}`}
                    className="bg-gray-100 text-gray-700 text-xs sm:text-sm font-medium pl-2 pr-3 py-1 rounded-full flex items-center gap-1.5 hover:bg-indigo-100 hover:text-indigo-700 transition-colors group/skill"
                >
                    <span aria-hidden="true">
                        {skillIcons[skill] || <CodeIcon className="w-4 h-4 text-gray-500" />}
                    </span>
                    {skill}
                </button>
            ))}
        </div>
    </div>
);

const ProjectCard: React.FC<ProjectType & { index: number; onSelect: () => void; }> = ({ date, title, category, status, description, highlights, technologies, index, tags, onSelect, liveDemoUrl, codeUrl }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                observer.unobserve(entry.target);
            }
        }, { threshold: 0.1 });

        const currentRef = cardRef.current;
        if (currentRef) observer.observe(currentRef);
        return () => { if (currentRef) observer.unobserve(currentRef); };
    }, []);

    const statusColors = {
        Live: 'bg-emerald-50 text-emerald-700 border-emerald-200 shadow-sm shadow-emerald-100/50',
        Completed: 'bg-blue-50 text-blue-700 border-blue-200 shadow-sm shadow-blue-100/50',
        Working: 'bg-amber-50 text-amber-700 border-amber-200 shadow-sm shadow-amber-100/50'
    };

    const statusLabels = {
        Live: '✅ Completed',
        Completed: '✅ Completed',
        Working: '🚧 In Progress'
    };

    const StatusIcon = ({ status }: { status: ProjectType['status'] }) => {
        switch (status) {
            case 'Live': return (
                <span className="relative flex h-2 w-2 mr-1" aria-hidden="true">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
            );
            case 'Completed': return <CheckCircleIcon className="w-3.5 h-3.5 mr-1 text-blue-500" aria-hidden="true" />;
            case 'Working': return <HammerIcon className="w-3.5 h-3.5 mr-1 text-amber-500 animate-bounce" aria-hidden="true" />;
            default: return null;
        }
    };

    return (
        <div
            ref={cardRef}
            onClick={onSelect}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(); } }}
            tabIndex={0}
            role="button"
            aria-label={`View details for ${title}`}
            className={`relative bg-white p-6 md:p-8 rounded-3xl border border-[#E5E7EB] hover:border-indigo-400/50 shadow-sm hover:shadow-md hover:-translate-y-2 flex flex-col transition-all duration-500 ease-out cursor-pointer group focus:outline-none focus:ring-2 focus:ring-indigo-500 ${ isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8' }`}
            style={{ transitionDelay: `${index * 100}ms` }}
        >
            {/* Header: icon + status badge */}
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center justify-center w-12 h-12 md:w-14 md:h-14 bg-indigo-100 rounded-2xl group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500" aria-hidden="true">
                    <CodeIcon className="text-indigo-500 w-6 h-6 md:w-7 md:h-7" />
                </div>
                <span className={`flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border transition-all duration-300 group-hover:shadow-sm ${statusColors[status]}`}>
                    <StatusIcon status={status} />
                    {statusLabels[status]}
                </span>
            </div>

            {/* Date + Category Badge */}
            <div className="flex items-center gap-2 mb-2">
                <p className="text-indigo-500 font-semibold text-xs tracking-widest uppercase">{date}</p>
                <span className="text-gray-300 text-xs">•</span>
                <span className="bg-indigo-50 text-indigo-600 text-[10px] font-bold px-2 py-0.5 rounded-full border border-indigo-100 uppercase tracking-wider">{category}</span>
            </div>

            {/* Title */}
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">{title}</h3>

            {/* Description */}
            <div className="relative flex-grow min-h-[80px] mb-4">
                <ul className="space-y-1.5 list-disc list-inside text-sm text-gray-600 leading-relaxed transition-opacity duration-300 md:group-hover:opacity-0">
                    {description.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
                <div className="hidden md:flex absolute inset-0 flex-col items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true">
                    {liveDemoUrl !== '#' && (
                        <a href={liveDemoUrl} onClick={(e) => e.stopPropagation()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 text-sm text-white bg-gray-900 rounded-full hover:bg-gray-700 transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg">
                            <ExternalLinkIcon className="w-4 h-4" aria-hidden="true" />
                            <span>Live Demo</span>
                        </a>
                    )}
                    {codeUrl !== '#' && (
                        <a href={codeUrl} onClick={(e) => e.stopPropagation()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 text-sm text-gray-700 bg-white border border-gray-200 rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg">
                            <GithubIcon className="w-4 h-4" aria-hidden="true" />
                            <span>GitHub</span>
                        </a>
                    )}
                </div>
            </div>

            {/* Key Highlights */}
            <div className="mb-4">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Highlights</p>
                <div className="flex flex-wrap gap-1.5">
                    {highlights.slice(0, 6).map(h => (
                        <span key={h} className="bg-gray-50 text-gray-600 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-gray-100">{h}</span>
                    ))}
                    {highlights.length > 6 && (
                        <span className="bg-gray-50 text-gray-400 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-gray-100">+{highlights.length - 6} more</span>
                    )}
                </div>
            </div>

            {/* Tech Stack Badges */}
            <div className="mb-4">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Tech Stack</p>
                <div className="flex flex-wrap gap-2">
                    {technologies.map(tech => (
                        <span key={tech} className="bg-indigo-50 text-indigo-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-indigo-100 flex items-center gap-1">
                            {skillIcons[tech] ? <span className="scale-75 inline-flex" aria-hidden="true">{skillIcons[tech]}</span> : null}
                            {tech}
                        </span>
                    ))}
                </div>
            </div>

            {/* Category filter tags */}
            <div className="flex flex-wrap gap-2 mb-4">
                {tags.map(tag => <span key={tag} className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-3 py-1 rounded-full">{tag}</span>)}
            </div>

            {/* Action Buttons */}
            <div className="mt-auto pt-4 border-t border-gray-100 flex items-center gap-3">
                {codeUrl !== '#' && (
                    <a href={codeUrl} onClick={(e) => e.stopPropagation()} target="_blank" rel="noopener noreferrer" className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-bold text-gray-700 bg-white border border-gray-200 rounded-full hover:bg-gray-100 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                        <GithubIcon className="w-3.5 h-3.5" aria-hidden="true" />
                        GitHub
                    </a>
                )}
                {liveDemoUrl !== '#' && (
                    <a href={liveDemoUrl} onClick={(e) => e.stopPropagation()} target="_blank" rel="noopener noreferrer" className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-bold text-white bg-gray-900 rounded-full hover:bg-gray-700 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                        <ExternalLinkIcon className="w-3.5 h-3.5" aria-hidden="true" />
                        Live Demo
                    </a>
                )}
                {liveDemoUrl === '#' && codeUrl === '#' && (
                    <span className="text-indigo-600 font-semibold text-sm group-hover:text-indigo-800 transition-colors flex items-center justify-center gap-2 w-full">
                        View Details
                        <ArrowRightIcon className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </span>
                )}
                {(liveDemoUrl !== '#' || codeUrl !== '#') && (
                    <button onClick={(e) => { e.stopPropagation(); onSelect(); }} className="text-indigo-500 hover:text-indigo-700 transition-colors p-2 rounded-full hover:bg-indigo-50" aria-label="View project details">
                        <ArrowRightIcon className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </button>
                )}
            </div>
        </div>
    );
};




const EducationCard: React.FC<EducationType & { index: number; isLast: boolean }> = ({
    period, degree, field, institution, location, status, coursework,
    metricValue, metricLabel, metricNote, index, isLast,
}) => {
    const [isVisible, setIsVisible] = useState(false);
    const [dotVisible, setDotVisible] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);
    const isPursuing = status === 'Pursuing';

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    // Dot animates in first, card shortly after
                    setTimeout(() => setDotVisible(true), index * 80);
                    setTimeout(() => setIsVisible(true), index * 80 + 120);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.15 }
        );
        const el = cardRef.current;
        if (el) observer.observe(el);
        return () => { if (el) observer.unobserve(el); };
    }, [index]);

    return (
        <div ref={cardRef} className="relative flex gap-4">
            {/* ── Timeline spine ── */}
            <div className="flex flex-col items-center flex-shrink-0" aria-hidden="true">
                {/* Dot */}
                <div
                    className={`
                        relative z-10 flex items-center justify-center
                        w-8 h-8 rounded-full
                        bg-white border-2 border-indigo-400
                        shadow-sm shadow-indigo-100
                        transition-all duration-500 ease-out
                        ${dotVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}
                    `}
                >
                    <svg className="w-4 h-4 text-indigo-500" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3z"/>
                        <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/>
                    </svg>
                    {isPursuing && (
                        <span className="absolute inset-0 rounded-full border-2 border-indigo-400 animate-ping opacity-30" />
                    )}
                </div>
                {/* Connector line */}
                {!isLast && (
                    <div className="w-px flex-1 mt-1 bg-gradient-to-b from-indigo-200 via-indigo-100 to-transparent" />
                )}
            </div>

            {/* ── Card ── */}
            <div className="flex-1 pb-2">
                <div
                    className={`
                        group bg-white rounded-[20px]
                        border border-gray-200/80
                        shadow-md shadow-gray-500/5
                        hover:shadow-lg hover:shadow-indigo-500/10
                        hover:-translate-y-1 hover:border-indigo-300/60
                        transition-all duration-[250ms] ease-out
                        p-4 sm:p-5
                        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}
                    `}
                >
                    {/* Top row */}
                    <div className="flex items-center justify-between gap-3 mb-2.5">
                        {/* Icon + period */}
                        <div className="flex items-center gap-2">
                            <span className="text-base" aria-hidden="true">🎓</span>
                            <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                                isPursuing
                                    ? 'bg-indigo-50 text-indigo-600 border border-indigo-100'
                                    : 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                            }`}>
                                {isPursuing && (
                                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-indigo-500 mr-1 animate-pulse align-middle" aria-hidden="true" />
                                )}
                                {period}
                            </span>
                        </div>

                        {/* Metric badge */}
                        <div
                            className="flex-shrink-0 flex flex-col items-center justify-center
                                bg-indigo-50/80 border border-indigo-100
                                rounded-xl px-3 py-1.5 min-w-[68px]
                                group-hover:scale-105 transition-transform duration-[250ms]"
                            aria-label={`${metricLabel}: ${metricValue}`}
                        >
                            <span className="text-base font-extrabold text-indigo-700 leading-none tracking-tight">
                                {metricValue}
                            </span>
                            <span className="text-[9px] font-semibold text-indigo-400 uppercase tracking-widest mt-0.5">
                                {metricLabel}
                            </span>
                            {metricNote && (
                                <span className="text-[9px] font-bold text-indigo-500">{metricNote}</span>
                            )}
                        </div>
                    </div>

                    {/* Degree */}
                    <h3 className="text-sm sm:text-base font-extrabold text-gray-900 leading-snug mb-0.5">
                        {degree}
                    </h3>
                    <p className="text-xs text-gray-500 font-medium mb-2">{field}</p>

                    {/* University + location */}
                    <div className="flex items-center gap-1.5 flex-wrap">
                        <svg className="w-3 h-3 text-gray-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span className="text-xs font-semibold text-gray-700">{institution}</span>
                        <span className="text-gray-300 select-none" aria-hidden="true">·</span>
                        <span className="text-xs text-gray-400">{location}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};



const categoryConfig: Record<string, { label: string; classes: string; dot: string }> = {
    Featured:    { label: 'Featured',    classes: 'bg-amber-50 text-amber-700 border border-amber-100',   dot: 'bg-amber-500' },
    Coding:      { label: 'Coding',      classes: 'bg-blue-50 text-blue-700 border border-blue-100',       dot: 'bg-blue-500' },
    Certification: { label: 'Certification', classes: 'bg-emerald-50 text-emerald-700 border border-emerald-100', dot: 'bg-emerald-500' },
    Competition: { label: 'Competition', classes: 'bg-indigo-50 text-indigo-700 border border-indigo-100', dot: 'bg-indigo-500' },
    Leadership:  { label: 'Leadership',  classes: 'bg-rose-50 text-rose-700 border border-rose-100',       dot: 'bg-rose-500' },
};

const achievementIllustrations: Record<string, React.ReactNode> = {
    Featured: (
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-50">
            <div className="text-center">
                <div className="text-5xl mb-2">⚡</div>
                <div className="flex justify-center gap-1 mt-2">
                    {[400, 350, 300, 250, 200, 150].map((v, i) => (
                        <div key={i} className="w-2 rounded-full bg-amber-300/70" style={{ height: `${(v / 400) * 40}px`, alignSelf: 'flex-end' }} aria-hidden="true" />
                    ))}
                </div>
            </div>
        </div>
    ),
    Certification: (
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-50">
            <div className="text-center">
                <div className="text-5xl">🏅</div>
                <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mt-2">Certified</p>
            </div>
        </div>
    ),
    Competition: (
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-50">
            <div className="text-center">
                <div className="text-5xl">🥉</div>
                <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest mt-2">3rd Runner-Up</p>
            </div>
        </div>
    ),
    Coding: (
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-sky-50">
            <div className="text-5xl">💻</div>
        </div>
    ),
    Leadership: (
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-rose-50 to-pink-50">
            <div className="text-5xl">🌟</div>
        </div>
    ),
};

const AchievementCard: React.FC<AchievementType & { index: number }> = ({
    title, description, date, category = 'Featured', tags = [], credentialUrl, credentialLabel, index,
}) => {
    const [isVisible, setIsVisible] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);
    const cfg = categoryConfig[category] ?? categoryConfig['Featured'];

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) { setIsVisible(true); observer.unobserve(entry.target); } },
            { threshold: 0.1 }
        );
        const el = cardRef.current;
        if (el) observer.observe(el);
        return () => { if (el) observer.unobserve(el); };
    }, []);

    return (
        <div
            ref={cardRef}
            className={`transition-all duration-500 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: `${index * 100}ms` }}
        >
            <div className="group flex flex-col h-full bg-white rounded-[22px] border border-gray-200/80 shadow-lg shadow-gray-500/5 hover:shadow-xl hover:shadow-indigo-500/10 hover:-translate-y-1.5 hover:border-indigo-300/60 transition-all duration-[250ms] ease-out overflow-hidden">
                {/* Image / Illustration area */}
                <div className="relative h-44 overflow-hidden flex-shrink-0">
                    <div className="w-full h-full transition-transform duration-[250ms] ease-out group-hover:scale-105" aria-hidden="true">
                        {achievementIllustrations[category]}
                    </div>
                    {/* Category badge – top right */}
                    <div className="absolute top-3 right-3">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold shadow-sm ${cfg.classes}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} aria-hidden="true" />
                            {cfg.label}
                        </span>
                    </div>
                </div>

                {/* Card body */}
                <div className="flex flex-col flex-1 p-5 sm:p-6">
                    {/* Title */}
                    <h3 className="text-base sm:text-lg font-extrabold text-gray-900 leading-snug mb-2 group-hover:text-indigo-700 transition-colors duration-[250ms]">
                        {title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-gray-600 leading-relaxed flex-1 mb-4">
                        {description}
                    </p>

                    {/* Tags */}
                    {tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-4">
                            {tags.map(tag => (
                                <span key={tag} className="bg-gray-100 text-gray-600 text-[11px] font-semibold px-2.5 py-1 rounded-full border border-gray-200">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto">
                        {date && (
                            <span className="text-xs text-gray-400 font-medium">{date}</span>
                        )}
                        {credentialUrl ? (
                            <a
                                href={credentialUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${credentialLabel ?? 'View credential'} for ${title}`}
                                className="ml-auto inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors duration-150"
                            >
                                {credentialLabel ?? 'View Credential'}
                                <ExternalLinkIcon className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                        ) : credentialLabel ? (
                            <span className="ml-auto inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600">
                                {credentialLabel}
                                <ArrowRightIcon className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                        ) : null}
                    </div>
                </div>
            </div>
        </div>
    );
};



const DataLinkBackground = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const mouseRef = useRef({ x: -1000, y: -1000 });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        let particles: { x: number; y: number; vx: number; vy: number; size: number }[] = [];
        const particleCount = 100; // Increased from 60
        const connectionDistance = 180; // Increased from 150
        const mouseConnectionDistance = 250; // Increased from 200

        const init = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            particles = [];
            for (let i = 0; i < particleCount; i++) {
                particles.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    vx: (Math.random() - 0.5) * 0.6,
                    vy: (Math.random() - 0.5) * 0.6,
                    size: Math.random() * 2.5 + 1
                });
            }
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach((p, i) => {
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
                if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(99, 102, 241, 0.35)'; // Increased opacity from 0.2
                ctx.fill();

                // Connect to other particles
                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p.x - p2.x;
                    const dy = p.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < connectionDistance) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        const opacity = 1 - dist / connectionDistance;
                        ctx.strokeStyle = `rgba(99, 102, 241, ${opacity * 0.25})`; // Increased opacity from 0.15
                        ctx.lineWidth = 0.8; // Increased from 0.5
                        ctx.stroke();
                    }
                }

                // Connect to mouse
                const mdx = p.x - mouseRef.current.x;
                const mdy = p.y - mouseRef.current.y;
                const mdist = Math.sqrt(mdx * mdx + mdy * mdy);

                if (mdist < mouseConnectionDistance) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(mouseRef.current.x, mouseRef.current.y);
                    const opacity = 1 - mdist / mouseConnectionDistance;
                    ctx.strokeStyle = `rgba(99, 102, 241, ${opacity * 0.5})`; // Increased from 0.3
                    ctx.lineWidth = 1.5; // Increased from 1
                    ctx.stroke();
                    
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.size * 1.8, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(99, 102, 241, ${opacity * 0.7})`; // Increased from 0.5
                    ctx.fill();
                }
            });

            animationFrameId = requestAnimationFrame(animate);
        };

        const handleMouseMove = (e: MouseEvent) => {
            mouseRef.current = { x: e.clientX, y: e.clientY };
        };

        const handleResize = () => {
            init();
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('resize', handleResize);
        init();
        animate();

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none z-0 opacity-60"
            style={{ mixBlendMode: 'multiply' }}
        />
    );
};


const SkillModal: React.FC<{ skill: SkillDetail | null; onClose: () => void; }> = ({ skill, onClose }) => {
    const [isVisible, setIsVisible] = useState(false);
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', handleKeyDown);
        
        if (skill) {
            document.body.style.overflow = 'hidden';
            setTimeout(() => setIsVisible(true), 10);
        } else {
            setIsVisible(false);
        }

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'auto';
        };
    }, [skill, onClose]);
    
    if (!skill) return null;

    const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
            onClose();
        }
    };

    return (
        <div
            onClick={handleBackdropClick}
            className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}
            aria-modal="true"
            role="dialog"
        >
            <div
                ref={modalRef}
                className={`bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-y-auto p-6 sm:p-8 md:p-10 transition-all duration-300 ease-out ${isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}
                aria-labelledby="skill-modal-title"
            >
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-800 transition-colors z-10" aria-label="Close skill details">
                    <XIcon className="w-6 h-6" aria-hidden="true" />
                </button>
                
                <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-500" aria-hidden="true">
                        {skillIcons[skill.name] ? React.cloneElement(skillIcons[skill.name] as React.ReactElement, { className: 'w-10 h-10' }) : <CodeIcon className="w-10 h-10" />}
                    </div>
                    <div>
                        <h2 id="skill-modal-title" className="text-2xl sm:text-3xl font-extrabold text-gray-900">{skill.name}</h2>
                        {skill.year !== "N/A" && (
                            <p className="text-indigo-500 font-semibold text-xs tracking-widest uppercase">Released: {skill.year}</p>
                        )}
                    </div>
                </div>

                <div className="prose max-w-none text-gray-600">
                    <p className="text-lg font-medium text-gray-800 mb-4">{skill.description}</p>
                    <p className="leading-relaxed">{skill.details}</p>
                </div>
                
                <div className="mt-8 pt-6 border-t border-gray-100 flex justify-end">
                    <button 
                        onClick={onClose}
                        className="px-6 py-2 bg-gray-900 text-white font-bold rounded-full hover:bg-gray-700 transition-all"
                    >
                        Got it
                    </button>
                </div>
            </div>
        </div>
    );
};



// ── CertificatesCarousel ─────────────────────────────────────────────────────

const CertificatesCarousel: React.FC = () => {
    const total = qualifications.length;
    const [active, setActive] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const [dragStart, setDragStart] = useState<number | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const autoRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const go = (dir: 1 | -1) => setActive(i => (i + dir + total) % total);

    // Auto-play
    useEffect(() => {
        if (isHovered) return;
        autoRef.current = setInterval(() => go(1), 5000);
        return () => { if (autoRef.current) clearInterval(autoRef.current); };
    }, [isHovered, total]);

    // Keyboard nav
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.key === 'ArrowLeft') go(-1);
            if (e.key === 'ArrowRight') go(1);
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [total]);

    // Drag / swipe helpers
    const onDragStart = (clientX: number) => { setDragStart(clientX); setIsDragging(false); };
    const onDragMove = (clientX: number) => { if (dragStart !== null && Math.abs(clientX - dragStart) > 5) setIsDragging(true); };
    const onDragEnd = (clientX: number) => {
        if (dragStart === null) return;
        const diff = dragStart - clientX;
        if (Math.abs(diff) > 50) go(diff > 0 ? 1 : -1);
        setDragStart(null);
        setIsDragging(false);
    };

    const getOffset = (idx: number) => {
        let d = idx - active;
        if (d > total / 2) d -= total;
        if (d < -total / 2) d += total;
        return d;
    };

    return (
        <div
            className="relative w-full select-none"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            role="region"
            aria-label="Certificates carousel"
            aria-roledescription="carousel"
        >
            {/* ── Carousel track ── */}
            <div
                className="relative h-[480px] sm:h-[460px] md:h-[500px] overflow-hidden"
                onMouseDown={e => onDragStart(e.clientX)}
                onMouseMove={e => onDragMove(e.clientX)}
                onMouseUp={e => { onDragEnd(e.clientX); }}
                onMouseLeave={() => { setDragStart(null); setIsDragging(false); }}
                onTouchStart={e => onDragStart(e.touches[0].clientX)}
                onTouchMove={e => onDragMove(e.touches[0].clientX)}
                onTouchEnd={e => onDragEnd(e.changedTouches[0].clientX)}
                style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
            >
                {qualifications.map((cert, idx) => {
                    const offset = getOffset(idx);
                    const isCenter = offset === 0;
                    const isVisible = Math.abs(offset) <= 1;
                    if (!isVisible) return null;

                    // Layout values per position
                    const translateX = offset * 62; // percent
                    const scale = isCenter ? 1 : 0.78;
                    const opacity = isCenter ? 1 : 0.45;
                    const zIndex = isCenter ? 20 : 10;
                    const blur = isCenter ? 0 : 4;

                    const imageUrl = cert.imageUrl
                        || `https://s.wordpress.com/mshots/v1/${encodeURIComponent(cert.verifyUrl)}?w=900`;
                    const year = cert.date.split(' ').pop() ?? cert.date;
                    const orgInitials = (cert.organization ?? 'CERT')
                        .split(/[/ ]/)[0].slice(0, 2).toUpperCase();

                    return (
                        <div
                            key={cert.name}
                            aria-roledescription="slide"
                            aria-label={`${idx + 1} of ${total}: ${cert.name}`}
                            aria-hidden={!isCenter}
                            onClick={() => { if (!isDragging && !isCenter) go(offset > 0 ? 1 : -1); }}
                            style={{
                                position: 'absolute',
                                width: '100%',
                                maxWidth: '420px',
                                left: '50%',
                                top: '50%',
                                transform: `translate(calc(-50% + ${translateX}%), -50%) scale(${scale})`,
                                opacity,
                                zIndex,
                                filter: `blur(${blur}px)`,
                                transition: 'transform 0.45s cubic-bezier(0.4,0,0.2,1), opacity 0.45s ease, filter 0.45s ease',
                                cursor: isCenter ? 'default' : 'pointer',
                            }}
                        >
                            <div className={`bg-white rounded-[20px] border overflow-hidden transition-all duration-300 ${
                                isCenter
                                    ? 'border-gray-200 shadow-[0_20px_60px_rgba(0,0,0,0.12)] hover:-translate-y-1.5 hover:shadow-[0_28px_70px_rgba(0,0,0,0.16)]'
                                    : 'border-gray-100 shadow-md'
                            }`}>
                                {/* Image */}
                                <div className="relative w-full overflow-hidden bg-gray-50 group" style={{ aspectRatio: '16/10' }}>
                                    <img
                                        src={imageUrl}
                                        alt={cert.name}
                                        referrerPolicy="no-referrer"
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        onError={e => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                                    />
                                    {/* Fallback gradient cover */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 flex flex-col items-center justify-center -z-10">
                                        <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-3">
                                            <span className="text-2xl font-black text-gray-400">{orgInitials}</span>
                                        </div>
                                        <CertificateIcon className="w-8 h-8 text-gray-300" aria-hidden="true" />
                                    </div>
                                    {/* Year badge */}
                                    <div className="absolute top-3 right-3 px-2.5 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[11px] font-bold text-gray-700 shadow-sm border border-white/60">
                                        {year}
                                    </div>
                                </div>

                                {/* Info */}
                                <div className="p-5">
                                    <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest mb-1">
                                        {cert.organization ?? 'Certification'}
                                    </p>
                                    <h3 className="text-sm font-bold text-gray-900 leading-snug line-clamp-2 mb-3">
                                        {cert.name}
                                    </h3>
                                    {cert.skills && cert.skills.length > 0 && (
                                        <div className="flex flex-wrap gap-1.5 mb-4">
                                            {cert.skills.map(s => (
                                                <span key={s} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-[10px] font-semibold rounded-full">
                                                    {s}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                    {isCenter && (
                                        <a
                                            href={cert.verifyUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
                                            onClick={e => e.stopPropagation()}
                                        >
                                            Verify Credential
                                            <ExternalLinkIcon className="w-3.5 h-3.5" aria-hidden="true" />
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* ── Prev button — left edge ── */}
            <button
                onClick={() => go(-1)}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center text-gray-600 hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-400"
                aria-label="Previous certificate"
            >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
            </button>

            {/* ── Next button — right edge ── */}
            <button
                onClick={() => go(1)}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center text-gray-600 hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-400"
                aria-label="Next certificate"
            >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
            </button>

            {/* ── Dots — centered below ── */}
            <div className="flex items-center justify-center gap-2 mt-5" role="tablist" aria-label="Slide indicators">
                {qualifications.map((_, i) => (
                    <button
                        key={i}
                        role="tab"
                        aria-selected={i === active}
                        aria-label={`Go to slide ${i + 1}`}
                        onClick={() => setActive(i)}
                        className={`rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gray-400 ${
                            i === active
                                ? 'w-6 h-2 bg-gray-900'
                                : 'w-2 h-2 bg-gray-300 hover:bg-gray-500'
                        }`}
                    />
                ))}
            </div>

        </div>
    );
};

// ── CertificateModal ─────────────────────────────────────────────────────────

const CertificateModal: React.FC<{ certificate: QualificationType | null; onClose: () => void; }> = ({ certificate, onClose }) => {
    const [isVisible, setIsVisible] = useState(false);
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', handleKeyDown);
        
        if (certificate) {
            document.body.style.overflow = 'hidden';
            setTimeout(() => setIsVisible(true), 10);
        } else {
            setIsVisible(false);
        }

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'auto';
        };
    }, [certificate, onClose]);
    
    if (!certificate) return null;

    const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
            onClose();
        }
    };

    // Auto-generate image URL from verifyUrl if imageUrl is not provided
    const displayImageUrl = certificate.imageUrl || `https://s.wordpress.com/mshots/v1/${encodeURIComponent(certificate.verifyUrl)}?w=1200`;

    return (
        <div
            onClick={handleBackdropClick}
            className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.8)' }}
            aria-modal="true"
            role="dialog"
        >
            <div
                ref={modalRef}
                className={`bg-white rounded-3xl shadow-2xl w-full max-w-3xl overflow-hidden transition-all duration-300 ease-out ${isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}
            >
                <div className="relative bg-gray-100 min-h-[300px] flex items-center justify-center">
                    <button onClick={onClose} className="absolute top-4 right-4 bg-black/20 hover:bg-black/40 text-white p-2 rounded-full transition-colors z-10" aria-label="Close certificate">
                        <XIcon className="w-6 h-6" aria-hidden="true" />
                    </button>
                    <img 
                        src={displayImageUrl} 
                        alt={certificate.name} 
                        className="w-full h-auto object-contain max-h-[70vh] shadow-inner"
                        referrerPolicy="no-referrer"
                        onLoad={(e) => (e.currentTarget.style.opacity = '1')}
                        style={{ opacity: 0, transition: 'opacity 0.5s ease-in-out' }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center -z-10">
                        <div className="flex flex-col items-center gap-3 text-gray-400">
                            <ActivityIcon className="w-8 h-8 animate-spin" />
                            <p className="text-sm font-medium">Generating Preview...</p>
                        </div>
                    </div>
                </div>
                <div className="p-6 sm:p-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">{certificate.name}</h2>
                    <p className="text-gray-500 mb-6 font-medium">Issued: {certificate.date}</p>
                    <div className="flex flex-wrap gap-4">
                        <a 
                            href={certificate.verifyUrl} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition-all shadow-lg hover:-translate-y-1"
                        >
                            Verify Credential
                            <ExternalLinkIcon className="w-5 h-5" />
                        </a>
                        <button 
                            onClick={onClose}
                            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 font-bold rounded-full hover:bg-gray-200 transition-all"
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};



const AchievementModal: React.FC<{ achievement: AchievementType | null; onClose: () => void; }> = ({ achievement, onClose }) => {
    const [isVisible, setIsVisible] = useState(false);
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', handleKeyDown);
        
        if (achievement) {
            document.body.style.overflow = 'hidden';
            setTimeout(() => setIsVisible(true), 10);
        } else {
            setIsVisible(false);
        }

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'auto';
        };
    }, [achievement, onClose]);
    
    if (!achievement) return null;

    const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
            onClose();
        }
    };

    return (
        <div
            onClick={handleBackdropClick}
            className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}
            aria-modal="true"
            role="dialog"
        >
            <div
                ref={modalRef}
                className={`bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-y-auto p-6 sm:p-8 md:p-10 transition-all duration-300 ease-out ${isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}
                aria-labelledby="achievement-modal-title"
            >
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-800 transition-colors z-10" aria-label="Close achievement details">
                    <XIcon className="w-6 h-6" aria-hidden="true" />
                </button>
                
                <div className="mb-6">
                    <p className="text-indigo-500 font-semibold text-xs tracking-widest uppercase mb-2">{achievement.date}</p>
                    <h2 id="achievement-modal-title" className="text-2xl sm:text-3xl font-extrabold text-gray-900">{achievement.title}</h2>
                </div>

                <div className="prose max-w-none text-gray-600">
                    <p className="text-lg font-medium text-gray-800 mb-4">{achievement.description}</p>
                    {achievement.detailedDescription && (
                        <p className="leading-relaxed mb-4">{achievement.detailedDescription}</p>
                    )}
                    {achievement.impact && (
                        <div className="mt-6 p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                            <h4 className="text-sm font-bold text-indigo-900 uppercase tracking-wider mb-2">Impact</h4>
                            <p className="text-indigo-800 text-sm leading-relaxed">{achievement.impact}</p>
                        </div>
                    )}
                </div>
                
                <div className="mt-8 pt-6 border-t border-gray-100 flex justify-end">
                    <button 
                        onClick={onClose}
                        className="px-6 py-2 bg-gray-900 text-white font-bold rounded-full hover:bg-gray-700 transition-all"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

// ── CVPreviewModal ────────────────────────────────────────────────────────────
// Displays the active CV PDF directly inside an Apple-inspired white popup modal.

const getEmbedPdfUrl = (url: string): string => {
    const driveMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)/);
    if (driveMatch) {
        return `https://drive.google.com/file/d/${driveMatch[1]}/preview`;
    }
    return url;
};

const CVPreviewModal: React.FC<{
    cv: CVOption;
    onClose: () => void;
}> = ({ cv, onClose }) => {
    const [isVisible, setIsVisible] = useState(false);
    const [iframeError, setIframeError] = useState(false);
    const modalRef = useRef<HTMLDivElement>(null);
    const closeBtnRef = useRef<HTMLButtonElement>(null);

    const handleClose = () => {
        setIsVisible(false);
        setTimeout(onClose, 180);
    };

    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') handleClose();
        };
        document.addEventListener('keydown', handleKeyDown);

        const animTimer = setTimeout(() => setIsVisible(true), 10);
        const focusTimer = setTimeout(() => closeBtnRef.current?.focus(), 60);

        return () => {
            clearTimeout(animTimer);
            clearTimeout(focusTimer);
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, []);

    const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
            handleClose();
        }
    };

    const hasValidPdf = Boolean(cv.viewUrl && cv.viewUrl !== '#');
    const embedUrl = hasValidPdf ? getEmbedPdfUrl(cv.viewUrl) : '';

    return (
        <div
            onClick={handleBackdropClick}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cv-preview-title"
            className={`fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-sm transition-opacity duration-200 ${
                isVisible ? 'opacity-100' : 'opacity-0'
            }`}
        >
            <div
                ref={modalRef}
                className={`w-[94vw] sm:w-[88vw] max-w-6xl h-[88vh] sm:h-[90vh] bg-white rounded-2xl sm:rounded-3xl border border-gray-200 shadow-2xl flex flex-col overflow-hidden transition-all duration-200 ${
                    isVisible ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-3'
                }`}
            >
                {/* Modal Header */}
                <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-gray-200 bg-white flex-shrink-0">
                    <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                            <FileTextIcon className="w-4 h-4 text-blue-600" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                            <h2
                                id="cv-preview-title"
                                className="text-sm sm:text-base font-bold text-gray-900 truncate"
                            >
                                Preview: {cv.label}
                            </h2>
                            <p className="text-[11px] text-gray-500 hidden sm:block truncate">
                                {cv.downloadFilename}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                        {cv.downloadUrl && cv.downloadUrl !== '#' && (
                            <a
                                href={cv.downloadUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                download={cv.downloadFilename}
                                className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold rounded-full shadow-sm transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                            >
                                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V3" />
                                </svg>
                                <span>Download</span>
                            </a>
                        )}

                        <button
                            ref={closeBtnRef}
                            type="button"
                            onClick={handleClose}
                            aria-label="Close CV preview"
                            className="w-9 h-9 rounded-full flex items-center justify-center text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-gray-400"
                        >
                            <XIcon className="w-5 h-5" aria-hidden="true" />
                        </button>
                    </div>
                </div>

                {/* Embedded PDF Viewer */}
                <div className="flex-1 min-h-0 w-full bg-gray-50 flex items-center justify-center">
                    {hasValidPdf && !iframeError ? (
                        <iframe
                            src={embedUrl}
                            title={`Preview: ${cv.label}`}
                            onError={() => setIframeError(true)}
                            className="w-full h-full border-0"
                            allow="autoplay"
                        />
                    ) : (
                        <div className="text-center px-6 py-10 max-w-md">
                            <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-3">
                                <FileTextIcon className="w-6 h-6 text-gray-400" aria-hidden="true" />
                            </div>
                            <p className="text-sm font-semibold text-gray-800 mb-1">
                                PDF preview is currently unavailable
                            </p>
                            <p className="text-xs text-gray-500">
                                Use the Download button above to save {cv.label}.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const ProjectShowcase: React.FC<{ activeProject: ProjectType | null; onClose: () => void }> = ({ activeProject, onClose }) => {
    const displayProject = activeProject || projects[0];

    return (
        <section id="showcase" className="py-24 bg-white rounded-[3rem] border border-[#E5E7EB] my-20 relative">
            <button 
                onClick={onClose}
                className="absolute top-8 right-8 p-3 bg-white hover:bg-gray-50 rounded-full border border-[#E5E7EB] shadow-sm transition-all hover:scale-110 z-10 group"
                aria-label="Close showcase"
            >
                <XIcon className="w-6 h-6 text-gray-500 group-hover:text-gray-900" />
            </button>
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <p className="text-sm font-semibold text-indigo-500 uppercase tracking-widest">Deep Dive</p>
                    <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight mt-2">Project Showcase</h2>
                    <p className="mt-4 text-gray-600 max-w-2xl mx-auto">A detailed look into the architecture, challenges, and solutions of my key technical projects.</p>
                </div>
                
                <div className="space-y-32">
                    {displayProject && (
                        <div 
                            key={displayProject.title} 
                            id={`project-${displayProject.title.toLowerCase().replace(/\s+/g, '-')}`}
                            className="flex flex-col lg:flex-row gap-12 items-start scroll-mt-32 animate-in fade-in slide-in-from-bottom-8 duration-700"
                        >
                            {/* Project Info */}
                            <div className="lg:w-1/2 space-y-6">
                                <div className="flex items-center gap-4">
                                    <span className="text-indigo-500 font-bold tracking-widest uppercase text-sm">{displayProject.date}</span>
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border shadow-sm ${
                                        displayProject.status === 'Live' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                                        displayProject.status === 'Completed' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                                        'bg-amber-50 text-amber-700 border-amber-200'
                                    }`}>{displayProject.status}</span>
                                </div>
                                <h3 className="text-3xl md:text-5xl font-black text-gray-900">{displayProject.title}</h3>
                                <p className="text-lg text-gray-600 leading-relaxed">{displayProject.detailedDescription}</p>
                                
                                <div className="space-y-4">
                                    <h4 className="text-xl font-bold text-gray-800">Key Technologies</h4>
                                    <div className="flex flex-wrap gap-3">
                                        {displayProject.technologies.map(tech => (
                                            <div key={tech} className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                                {skillIcons[tech] || <CodeIcon className="w-4 h-4 text-gray-400" />}
                                                <span className="text-sm font-semibold text-gray-700">{tech}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-4 pt-4">
                                    {displayProject.liveDemoUrl !== '#' && (
                                        <a href={displayProject.liveDemoUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-full font-bold hover:bg-gray-700 transition-all shadow-lg hover:-translate-y-1">
                                            <ExternalLinkIcon className="w-5 h-5" />
                                            Live Demo
                                        </a>
                                    )}
                                    {displayProject.codeUrl !== '#' && (
                                        <a href={displayProject.codeUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-white text-gray-900 border border-gray-200 px-6 py-3 rounded-full font-bold hover:bg-gray-50 transition-all shadow-md hover:-translate-y-1">
                                            <GithubIcon className="w-5 h-5" />
                                            Source Code
                                        </a>
                                    )}
                                </div>
                            </div>

                            {/* Challenges & Solutions */}
                            <div className="lg:w-1/2 bg-white p-8 md:p-12 rounded-[2.5rem] border border-[#E5E7EB] shadow-sm">
                                <div className="space-y-8">
                                    <div>
                                        <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                            <WrenchIcon className="w-6 h-6 text-indigo-500" />
                                            The Challenge
                                        </h4>
                                        <ul className="space-y-3">
                                            {displayProject.challenges.map((challenge, i) => (
                                                <li key={i} className="flex items-start gap-3 text-gray-600">
                                                    <span className="mt-1.5 w-1.5 h-1.5 bg-indigo-400 rounded-full flex-shrink-0"></span>
                                                    {challenge}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    
                                    <div className="pt-8 border-t border-gray-100">
                                        <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                            <BrainIcon className="w-6 h-6 text-emerald-500" />
                                            The Solution
                                        </h4>
                                        <ul className="space-y-4">
                                            {displayProject.solutions.map((solution, i) => (
                                                <li key={i} className="bg-white p-4 rounded-2xl border border-[#E5E7EB] shadow-sm">
                                                    <p className="text-gray-700 font-medium">{solution.description}</p>
                                                    {solution.resource && (
                                                        <a href={solution.resource.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-xs text-indigo-600 mt-2 font-bold hover:underline">
                                                            {solution.resource.label}
                                                            <ExternalLinkIcon className="w-3 h-3 ml-1" />
                                                        </a>
                                                    )}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

// ── CVPillTrigger ─────────────────────────────────────────────────────────────
// Step 1: compact pill shown above the resume section. Clicking opens the modal.

const CVPillTrigger: React.FC<{
    activeId: string;
    onClick: () => void;
    isOpen: boolean;
}> = ({ activeId, onClick, isOpen }) => {
    const activeCV = cvOptions.find(c => c.id === activeId) ?? cvOptions[0];

    return (
        <button
            onClick={onClick}
            aria-haspopup="dialog"
            aria-expanded={isOpen}
            aria-label={`Active CV: ${activeCV.label}. Click to change.`}
            className={`
                inline-flex items-center gap-3 h-12 px-5 rounded-full
                bg-white border border-[#E5E7EB] shadow-sm
                hover:border-gray-300 hover:shadow-md
                focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2
                transition-all duration-200 group select-none
            `}
        >
            {/* Resume icon */}
            <FileTextIcon className="w-4 h-4 text-indigo-500 flex-shrink-0" aria-hidden="true" />

            {/* Label */}
            <span className="text-sm font-semibold text-gray-800 whitespace-nowrap">
                {activeCV.label}
            </span>

            {/* Chevron — rotates 180° when modal is open */}
            <svg
                className={`w-4 h-4 text-gray-400 flex-shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
                aria-hidden="true"
            >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
        </button>
    );
};

// ── CVSelectorModal ───────────────────────────────────────────────────────────
// Step 2: full-screen modal with large resume cards.

const CVSelectorModal: React.FC<{
    activeId: string;
    onChange: (id: string) => void;
    onClose: () => void;
}> = ({ activeId, onChange, onClose }) => {
    const [isVisible, setIsVisible] = useState(false);
    const [localActiveId, setLocalActiveId] = useState(activeId);
    const modalRef = useRef<HTMLDivElement>(null);
    const firstFocusRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => { if (e.key === 'Escape') handleClose(); };
        document.addEventListener('keydown', handleKeyDown);
        document.body.style.overflow = 'hidden';
        // Trigger entrance animation
        const t = setTimeout(() => {
            setIsVisible(true);
            firstFocusRef.current?.focus();
        }, 10);
        return () => {
            clearTimeout(t);
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
        };
    }, []);

    const handleClose = () => {
        setIsVisible(false);
        setTimeout(onClose, 280);
    };

    const handleSelect = (id: string) => {
        setLocalActiveId(id);
        onChange(id);
        localStorage.setItem(CV_ACTIVE_KEY, id);
    };

    const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (modalRef.current && !modalRef.current.contains(e.target as Node)) handleClose();
    };

    return (
        <div
            onClick={handleBackdropClick}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cv-modal-title"
            className={`fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 transition-all duration-300 ${
                isVisible ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }}
        >
            {/* Modal panel */}
            <div
                ref={modalRef}
                className={`
                    relative w-full sm:w-[90%] md:max-w-[750px]
                    bg-white rounded-t-[24px] sm:rounded-[24px]
                    shadow-[0_32px_80px_-12px_rgba(0,0,0,0.35)]
                    overflow-hidden
                    transition-all duration-300 ease-out
                    ${isVisible
                        ? 'translate-y-0 opacity-100 scale-100'
                        : 'translate-y-6 opacity-0 scale-[0.96]'}
                `}
            >
                {/* ── Header ─────────────────────────────────────────── */}
                <div className="px-8 pt-8 pb-6 border-b border-gray-100 flex items-start justify-between gap-4">
                    <div>
                        <h2
                            id="cv-modal-title"
                            className="text-2xl font-extrabold text-gray-900 tracking-tight"
                        >
                            Select Active CV
                        </h2>
                        <p className="mt-1.5 text-sm text-gray-500">
                            Choose which CV is active for preview and download.
                        </p>
                    </div>
                    <button
                        ref={firstFocusRef}
                        onClick={handleClose}
                        aria-label="Close modal"
                        className="flex-shrink-0 p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    >
                        <XIcon className="w-5 h-5" aria-hidden="true" />
                    </button>
                </div>

                {/* ── Cards ──────────────────────────────────────────── */}
                <div className="px-6 sm:px-8 py-6 space-y-3 max-h-[60vh] overflow-y-auto">
                    {cvOptions.map((cv, idx) => {
                        const isActive   = localActiveId === cv.id;
                        const isAvail    = cv.status === 'available';
                        const isSoon     = cv.status === 'coming-soon';

                        return (
                            <div
                                key={cv.id}
                                role={isAvail ? 'button' : undefined}
                                tabIndex={isAvail ? 0 : undefined}
                                aria-pressed={isActive}
                                aria-disabled={!isAvail}
                                onClick={() => isAvail && handleSelect(cv.id)}
                                onKeyDown={(e) => {
                                    if (!isAvail) return;
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        handleSelect(cv.id);
                                    }
                                }}
                                style={{
                                    animationDelay: `${idx * 50}ms`,
                                    /* stagger via inline — Tailwind can't do runtime delays */
                                }}
                                className={`
                                    relative flex items-center gap-4 px-5 rounded-[20px] border
                                    transition-all duration-[250ms] ease-out select-none
                                    min-h-[90px]
                                    animate-in fade-in slide-in-from-bottom-2
                                    focus:outline-none focus:ring-2 focus:ring-blue-500
                                    ${!isAvail
                                        ? 'opacity-50 cursor-not-allowed border-gray-100 bg-white'
                                        : isActive
                                            ? 'border-blue-500 bg-blue-50/40 shadow-[0_0_0_3px_rgba(59,130,246,0.16)] cursor-default'
                                            : 'border-gray-200 bg-white hover:border-blue-400 hover:shadow-md hover:-translate-y-[1px] cursor-pointer'
                                    }
                                `}
                            >
                                {/* Document icon */}
                                <div
                                    className={`
                                        flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center
                                        transition-colors duration-200
                                        ${isActive ? 'bg-blue-100' : 'bg-gray-100'}
                                    `}
                                    aria-hidden="true"
                                >
                                    <FileTextIcon className={`w-5 h-5 ${isActive ? 'text-blue-600' : 'text-gray-500'}`} />
                                </div>

                                {/* Title + badge */}
                                <div className="flex-1 min-w-0">
                                    <p className={`text-sm font-semibold truncate ${isActive ? 'text-blue-700' : 'text-gray-800'}`}>
                                        {cv.label}
                                    </p>
                                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                                        {isActive && (
                                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-blue-600 text-white">
                                                Active
                                            </span>
                                        )}
                                        {isAvail ? (
                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#DCFCE7] text-[#166534] border border-green-200">
                                                <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a]" aria-hidden="true" />
                                                Available
                                            </span>
                                        ) : isSoon ? (
                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#FEF3C7] text-[#B45309] border border-amber-200">
                                                <span className="w-1.5 h-1.5 rounded-full bg-[#d97706]" aria-hidden="true" />
                                                Coming Soon
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-gray-100 text-gray-500 border border-gray-200">
                                                Unavailable
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* Right-side action */}
                                <div className="flex-shrink-0">
                                    {isAvail ? (
                                        isActive ? (
                                            <span className="inline-flex items-center gap-1.5 text-blue-600 font-bold text-xs sm:text-sm">
                                                <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                                Selected
                                            </span>
                                        ) : (
                                            <button
                                                onClick={(e) => { e.stopPropagation(); handleSelect(cv.id); }}
                                                aria-label={`Select ${cv.label}`}
                                                className="px-4 py-1.5 rounded-full text-xs font-bold border border-gray-200 text-gray-700 bg-white hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            >
                                                Select
                                            </button>
                                        )
                                    ) : (
                                        <span className="text-xs italic text-gray-400" aria-hidden="true">
                                            Unavailable
                                        </span>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* ── Footer ─────────────────────────────────────────── */}
                <div className="px-8 py-5 border-t border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-emerald-500 rounded-full" aria-hidden="true" />
                        <p className="text-xs text-gray-400 font-medium">
                            Active:&nbsp;<span className="text-gray-700 font-bold">
                                {cvOptions.find(c => c.id === localActiveId)?.label ?? '—'}
                            </span>
                        </p>
                    </div>
                    <button
                        onClick={handleClose}
                        className="px-4 py-2 text-sm font-semibold text-gray-500 hover:text-gray-800 hover:bg-gray-100 rounded-xl transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};



// ── TrainingCard ──────────────────────────────────────────────────────────────

const statusConfig = {
    learning: {
        label: 'Currently Learning',
        classes: 'bg-blue-50 text-blue-700 border border-blue-200',
        dot: 'bg-blue-500',
    },
    completed: {
        label: 'Completed',
        classes: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
        dot: 'bg-emerald-500',
    },
    upcoming: {
        label: 'Upcoming',
        classes: 'bg-amber-50 text-amber-700 border border-amber-200',
        dot: 'bg-amber-500',
    },
};

const TrainingCard: React.FC<TrainingType & { index: number }> = ({
    title, organization, duration, status, logo, skills,
    description, achievements, certificate, index,
}) => {
    const [expanded, setExpanded] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const cfg = statusConfig[status];

    // Scroll-reveal
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) { setIsVisible(true); observer.unobserve(entry.target); } },
            { threshold: 0.1 }
        );
        const el = cardRef.current;
        if (el) observer.observe(el);
        return () => { if (el) observer.unobserve(el); };
    }, []);

    const toggle = () => setExpanded(e => !e);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    };

    return (
        <div
            ref={cardRef}
            className={`transition-all duration-500 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: `${index * 80}ms` }}
        >
            <div
                className={`
                    bg-white rounded-[22px] border
                    shadow-sm
                    transition-all duration-[250ms] ease-out
                    ${expanded
                        ? 'border-indigo-300/60 shadow-xl shadow-indigo-500/10'
                        : 'border-gray-200/80 hover:border-indigo-300/50 hover:shadow-xl hover:shadow-indigo-500/10 hover:-translate-y-1'
                    }
                `}
            >
                {/* ── Collapsed header ─────────────────────────────── */}
                <div
                    role="button"
                    tabIndex={0}
                    aria-expanded={expanded}
                    aria-controls={`training-details-${index}`}
                    onClick={toggle}
                    onKeyDown={handleKeyDown}
                    className="flex items-center gap-4 sm:gap-5 px-5 sm:px-7 py-5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-inset rounded-[22px] group"
                >
                    {/* Logo avatar */}
                    <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-2xl shadow-sm group-hover:scale-105 transition-transform duration-300">
                        {logo}
                    </div>

                    {/* Title + org */}
                    <div className="flex-1 min-w-0">
                        <h3 className="text-base sm:text-lg font-bold text-gray-900 leading-snug truncate sm:whitespace-normal">
                            {title}
                        </h3>
                        <p className="text-sm text-gray-500 font-medium mt-0.5 truncate">
                            {organization}
                        </p>
                    </div>

                    {/* Right side: duration + badge + icons */}
                    <div className="flex-shrink-0 flex flex-col items-end gap-2">
                        <div className="flex items-center gap-2">
                            {/* Status badge */}
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold ${cfg.classes}`}>
                                <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot} ${status === 'learning' ? 'animate-pulse' : ''}`} aria-hidden="true" />
                                {cfg.label}
                            </span>
                            {/* Certificate external link */}
                            {certificate && certificate !== '#' && (
                                <a
                                    href={certificate}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                    aria-label={`View certificate for ${title}`}
                                    className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-all duration-150"
                                >
                                    <ExternalLinkIcon className="w-4 h-4" aria-hidden="true" />
                                </a>
                            )}
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-400 font-medium hidden sm:block">{duration}</span>
                            {/* Chevron */}
                            <svg
                                className={`w-5 h-5 text-gray-400 transition-transform duration-[250ms] ${expanded ? 'rotate-180' : ''}`}
                                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
                                aria-hidden="true"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                        {/* Duration shown on mobile below badge row */}
                        <span className="text-xs text-gray-400 font-medium sm:hidden">{duration}</span>
                    </div>
                </div>

                {/* ── Expandable details ────────────────────────────── */}
                <div
                    id={`training-details-${index}`}
                    ref={contentRef}
                    style={{
                        maxHeight: expanded ? (contentRef.current?.scrollHeight ?? 2000) + 'px' : '0px',
                        overflow: 'hidden',
                        transition: 'max-height 380ms cubic-bezier(0.4, 0, 0.2, 1)',
                    }}
                >
                    <div className="px-5 sm:px-7 pb-7 pt-2 border-t border-gray-100">
                        {/* Overview */}
                        <div className="mb-6 mt-4">
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Overview</p>
                            <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
                        </div>

                        {/* Skills */}
                        <div className="mb-6">
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Skills Learned</p>
                            <div className="flex flex-wrap gap-2">
                                {skills.map(skill => (
                                    <span
                                        key={skill}
                                        className="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-indigo-100"
                                    >
                                        {skillIcons[skill]
                                            ? <span className="scale-75 inline-flex" aria-hidden="true">{skillIcons[skill]}</span>
                                            : <CodeIcon className="w-3 h-3" aria-hidden="true" />}
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Achievements */}
                        <div className="mb-6">
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Achievements</p>
                            <ul className="space-y-2">
                                {achievements.map((a, i) => (
                                    <li key={i} className="flex items-start gap-2.5 text-sm text-gray-600">
                                        <div className="mt-1.5 w-1.5 h-1.5 bg-indigo-400 rounded-full flex-shrink-0" aria-hidden="true" />
                                        {a}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Certificate button */}
                        {certificate && (
                            <a
                                href={certificate}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white text-sm font-bold rounded-full hover:bg-gray-700 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-gray-600 focus:ring-offset-2"
                            >
                                <ExternalLinkIcon className="w-4 h-4" aria-hidden="true" />
                                View Certificate
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};



// ── AboutMe ───────────────────────────────────────────────────────────────────

const Keyword: React.FC<{ children: React.ReactNode; color?: 'indigo' | 'purple' | 'emerald' | 'amber' }> = ({
    children,
    color = 'indigo',
}) => {
    const colorMap = {
        indigo:  'text-indigo-600 bg-indigo-50  border-indigo-100',
        purple:  'text-purple-600 bg-purple-50  border-purple-100',
        emerald: 'text-emerald-600 bg-emerald-50 border-emerald-100',
        amber:   'text-amber-600  bg-amber-50   border-amber-100',
    };
    return (
        <span className={`inline-block font-semibold px-1.5 py-0.5 rounded-md border text-[0.95em] ${colorMap[color]}`}>
            {children}
        </span>
    );
};

const AboutMe: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.1 }
        );
        const el = sectionRef.current;
        if (el) observer.observe(el);
        return () => { if (el) observer.unobserve(el); };
    }, []);

    return (
        <section
            id="about-me"
            ref={sectionRef}
            className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8"
            aria-labelledby="about-me-heading"
        >
            <div
                className={`max-w-[850px] mx-auto transition-all duration-700 ease-out ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
            >
                {/* Section label + heading */}
                <div className="text-center mb-6">
                    <p className="text-sm font-semibold text-indigo-500 uppercase tracking-widest mb-2">Who I Am</p>
                    <h2
                        id="about-me-heading"
                        className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900"
                    >
                        About Me
                    </h2>
                    {/* Decorative underline */}
                    <div className="flex items-center justify-center gap-2 mt-3" aria-hidden="true">
                        <div className="w-12 h-1 rounded-full bg-indigo-500" />
                        <div className="w-3 h-1 rounded-full bg-indigo-300" />
                        <div className="w-1.5 h-1 rounded-full bg-indigo-200" />
                    </div>
                </div>

                {/* Content card */}
                <div className="bg-white rounded-3xl border border-[#E5E7EB] shadow-sm px-6 sm:px-10 md:px-14 py-6 sm:py-8 space-y-4 text-center">

                    {/* Paragraph 1 */}
                    <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                        Hi, I&apos;m <span className="font-bold text-gray-900">Kindikeri Srujan Kumar Reddy</span> 👋🏻, a B.Tech Computer Science and Engineering student specializing in Data Science and Data Engineering at Lovely Professional University. I&apos;m passionate about transforming data into meaningful insights and building intelligent, scalable applications that solve real-world problems.
                    </p>

                    {/* Paragraph 2 */}
                    <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                        My areas of interest include{' '}
                        <span className="font-semibold text-gray-900">
                            Data Science, Data Analytics, Machine Learning, Data Engineering, Cloud Computing, and Software Development
                        </span>
                        . I enjoy building practical projects that combine analytical thinking with modern technologies, from predictive machine learning models and data pipelines to interactive dashboards and full-stack applications.
                    </p>

                    {/* Paragraph 3 */}
                    <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                        I believe in continuous learning, effective problem-solving, and writing clean, efficient code. My goal is to keep exploring emerging technologies, strengthen my engineering skills, and develop reliable, user-focused solutions that create meaningful impact.
                    </p>

                </div>
            </div>
        </section>
    );
};

// ── EmailJS config ─────────────────────────────────────────────────────────────
const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID  as string;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string;
const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY  as string;

// ── ContactSection ─────────────────────────────────────────────────────────────

interface ContactFormState {
    name: string;
    email: string;
    subject: string;
    message: string;
}

// Sub-component: individual contact info card
const ContactInfoCard: React.FC<{
    icon: React.ReactNode;
    title: string;
    value: string;
    href: string | null;
    external?: boolean;
    copyValue?: string;
    delay?: number;
    isVisible: boolean;
}> = ({ icon, title, value, href, external = false, copyValue, delay = 0, isVisible }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (!copyValue) return;
        try {
            await navigator.clipboard.writeText(copyValue);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // Fallback ignored if clipboard permission is denied
        }
    };

    const cardClasses = `group flex items-center gap-4 bg-white p-4 rounded-2xl border border-[#E5E7EB] shadow-sm transition-all duration-300 ease-out hover:border-blue-200 hover:shadow-md hover:-translate-y-0.5 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
    }`;

    const content = (
        <>
            <div
                className="flex-shrink-0 w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-200"
                aria-hidden="true"
            >
                {icon}
            </div>
            <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-[0.14em] mb-0.5">{title}</p>
                {href ? (
                    <a
                        href={href}
                        target={external ? '_blank' : '_self'}
                        rel={external ? 'noopener noreferrer' : undefined}
                        aria-label={`${title}: ${value}`}
                        className="block text-sm font-semibold text-[#0F172A] truncate hover:text-blue-600 transition-colors duration-200 focus:outline-none focus:underline"
                    >
                        {value}
                    </a>
                ) : (
                    <p className="text-sm font-semibold text-[#0F172A] truncate">{value}</p>
                )}
            </div>
            {copyValue && (
                <button
                    type="button"
                    onClick={handleCopy}
                    aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
                    title={copied ? 'Copied!' : 'Copy email'}
                    className={`flex-shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                        copied
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200'
                    }`}
                >
                    {copied ? (
                        <>
                            <CheckCircleIcon className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Copied</span>
                        </>
                    ) : (
                        <>
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                                <rect x="9" y="9" width="13" height="13" rx="2" />
                                <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                            </svg>
                            <span>Copy</span>
                        </>
                    )}
                </button>
            )}
            {external && href && (
                <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${title} in new tab`}
                    className="flex-shrink-0 p-1.5 text-gray-400 hover:text-blue-600 transition-colors duration-200"
                >
                    <ExternalLinkIcon className="w-4 h-4" aria-hidden="true" />
                </a>
            )}
        </>
    );

    return (
        <div className={cardClasses} style={{ transitionDelay: `${delay}ms` }}>
            {content}
        </div>
    );
};

const ContactSection: React.FC = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const [isVisible, setIsVisible] = useState(false);
    const [form, setForm] = useState<ContactFormState>({ name: '', email: '', subject: '', message: '' });
    const [errors, setErrors] = useState<Partial<ContactFormState>>({});
    const [sendStatus, setSendStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
    const [errorMsg, setErrorMsg] = useState('');
    const [ripple, setRipple] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) { setIsVisible(true); observer.unobserve(entry.target); } },
            { threshold: 0.05 }
        );
        const el = sectionRef.current;
        if (el) observer.observe(el);
        return () => { if (el) observer.unobserve(el); };
    }, []);

    const validate = (): boolean => {
        const errs: Partial<ContactFormState> = {};
        if (!form.name.trim())    errs.name    = 'Full name is required.';
        if (!form.email.trim())   errs.email   = 'Email address is required.';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email address.';
        if (!form.subject.trim()) errs.subject = 'Subject is required.';
        if (!form.message.trim()) errs.message = 'Message is required.';
        setErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
        if (errors[name as keyof ContactFormState]) {
            setErrors(prev => ({ ...prev, [name]: undefined }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (sendStatus === 'sending') return;
        if (!validate()) return;

        const isEmailConfigured = Boolean(EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY);
        if (!isEmailConfigured) {
            setSendStatus('error');
            setErrorMsg(`Contact form delivery is not configured yet (missing EmailJS credentials). Please email me directly at ${contactDetails[0].value}.`);
            return;
        }

        setRipple(true);
        setTimeout(() => setRipple(false), 600);
        setSendStatus('sending');
        setErrorMsg('');
        try {
            await emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                {
                    from_name:  form.name,
                    from_email: form.email,
                    subject:    form.subject,
                    message:    form.message,
                    reply_to:   form.email,
                },
                EMAILJS_PUBLIC_KEY
            );
            setSendStatus('success');
            setForm({ name: '', email: '', subject: '', message: '' });
            setTimeout(() => setSendStatus('idle'), 6000);
        } catch {
            setSendStatus('error');
            setErrorMsg(`Something went wrong while sending your message. Please try again or email me directly at ${contactDetails[0].value}.`);
        }
    };

    const inputBase =
        'w-full bg-white border rounded-xl px-4 py-3 text-sm text-[#0F172A] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all duration-200';

    const emailItem = contactDetails.find(d => d.title === 'EMAIL');
    const linkedinItem = contactDetails.find(d => d.title === 'LINKEDIN');
    const githubItem = contactDetails.find(d => d.title === 'GITHUB');

    const contactCards: { icon: React.ReactNode; title: string; value: string; href: string | null; external: boolean; copyValue?: string }[] = [
        {
            icon: <MailIcon className="w-5 h-5" />,
            title: 'Email',
            value: emailItem?.value ?? 'kindikerisr@gmail.com',
            href: emailItem?.href ?? 'mailto:kindikerisr@gmail.com',
            external: false,
            copyValue: emailItem?.value ?? 'kindikerisr@gmail.com',
        },
        {
            icon: <LinkedInIcon className="w-5 h-5" />,
            title: 'LinkedIn',
            value: 'linkedin.com/in/kindiekri-srujan',
            href: linkedinItem?.href ?? 'https://www.linkedin.com/in/kindiekri-srujan/',
            external: true,
        },
        {
            icon: <GithubIcon className="w-5 h-5" />,
            title: 'GitHub',
            value: 'github.com/SrujanKindikeri',
            href: githubItem?.href ?? GITHUB_PROFILE_URL,
            external: true,
        },
        {
            icon: <LocationIcon className="w-5 h-5" />,
            title: 'Location',
            value: 'Punjab, India',
            href: null,
            external: false,
        },
    ];

    return (
        <section
            id="contact"
            ref={sectionRef}
            className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 relative bg-white"
            aria-labelledby="contact-heading"
        >
            <div className="relative">
                {/* ── Section header ── */}
                <div
                    className={`text-center mb-14 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                >
                    <p className="text-xs font-bold text-blue-600 uppercase tracking-[0.18em] mb-3">
                        LET&apos;S CONNECT
                    </p>
                    <h2
                        id="contact-heading"
                        className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#0F172A] mb-4"
                    >
                        Get in Touch
                    </h2>
                    <p className="text-base md:text-lg text-[#4B5563] max-w-2xl mx-auto leading-relaxed">
                        Have an opportunity, project idea, or just want to connect? I&apos;d love to hear from you.
                    </p>
                </div>

                {/* ── Two-column layout ── */}
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10 items-start">

                    {/* ════ LEFT COLUMN — Contact Info & Availability ════ */}
                    <div className="lg:col-span-2 space-y-4">

                        {/* Availability card */}
                        <div
                            className={`bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-sm transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                            style={{ transitionDelay: '80ms' }}
                        >
                            <div className="flex items-center gap-2.5 mb-2">
                                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                                </span>
                                <h3 className="text-sm font-bold text-[#0F172A]">Open to Opportunities</h3>
                            </div>
                            <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                                Interested in internships, collaborations, and software development opportunities.
                            </p>
                        </div>

                        {/* Contact info cards */}
                        {contactCards.map((card, i) => (
                            <ContactInfoCard
                                key={card.title}
                                icon={card.icon}
                                title={card.title}
                                value={card.value}
                                href={card.href}
                                external={card.external}
                                copyValue={card.copyValue}
                                delay={120 + i * 50}
                                isVisible={isVisible}
                            />
                        ))}
                    </div>

                    {/* ════ RIGHT COLUMN — Send a Message Form ════ */}
                    <div
                        className={`lg:col-span-3 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                        style={{ transitionDelay: '160ms' }}
                    >
                        <div className="bg-white rounded-3xl border border-[#E5E7EB] shadow-sm p-6 sm:p-8 relative overflow-hidden">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center" aria-hidden="true">
                                    <MessageSquareIcon className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-[#0F172A] leading-tight">Send a Message</h3>
                                    <p className="text-xs text-gray-500 mt-0.5">I typically reply within 24 hours</p>
                                </div>
                            </div>

                            {/* ── Success banner ── */}
                            {sendStatus === 'success' && (
                                <div
                                    role="alert"
                                    aria-live="polite"
                                    className="flex items-start gap-3 p-4 mb-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800"
                                >
                                    <CheckCircleIcon className="w-5 h-5 flex-shrink-0 mt-0.5 text-emerald-600" aria-hidden="true" />
                                    <div>
                                        <p className="text-sm font-bold">Message sent successfully!</p>
                                        <p className="text-xs mt-0.5 text-emerald-700">Thanks for reaching out — I&apos;ll get back to you soon.</p>
                                    </div>
                                </div>
                            )}

                            {/* ── Error banner ── */}
                            {sendStatus === 'error' && (
                                <div
                                    role="alert"
                                    aria-live="polite"
                                    className="flex items-start gap-3 p-4 mb-6 rounded-2xl bg-red-50 border border-red-200 text-red-800"
                                >
                                    <XIcon className="w-5 h-5 flex-shrink-0 mt-0.5 text-red-600" aria-hidden="true" />
                                    <div>
                                        <p className="text-sm font-bold">Unable to send message</p>
                                        <p className="text-xs mt-0.5 text-red-700">{errorMsg}</p>
                                    </div>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} noValidate aria-label="Contact form">
                                {/* Row 1: Name + Email */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                                    <div>
                                        <label htmlFor="cf-name" className="block text-[11px] font-bold text-gray-500 mb-1.5 uppercase tracking-[0.12em]">
                                            Full Name <span className="text-red-400" aria-hidden="true">*</span>
                                        </label>
                                        <input
                                            id="cf-name"
                                            name="name"
                                            type="text"
                                            autoComplete="name"
                                            value={form.name}
                                            onChange={handleChange}
                                            placeholder="Your full name"
                                            aria-required="true"
                                            aria-invalid={!!errors.name}
                                            aria-describedby={errors.name ? 'cf-name-err' : undefined}
                                            className={`${inputBase} ${errors.name ? 'border-red-300 focus:ring-red-300/60 focus:border-red-400' : 'border-gray-200'}`}
                                        />
                                        {errors.name && (
                                            <p id="cf-name-err" role="alert" className="flex items-center gap-1 text-xs text-red-500 mt-1.5">
                                                <XIcon className="w-3 h-3" aria-hidden="true" />{errors.name}
                                            </p>
                                        )}
                                    </div>
                                    <div>
                                        <label htmlFor="cf-email" className="block text-[11px] font-bold text-gray-500 mb-1.5 uppercase tracking-[0.12em]">
                                            Email Address <span className="text-red-400" aria-hidden="true">*</span>
                                        </label>
                                        <input
                                            id="cf-email"
                                            name="email"
                                            type="email"
                                            autoComplete="email"
                                            value={form.email}
                                            onChange={handleChange}
                                            placeholder="you@example.com"
                                            aria-required="true"
                                            aria-invalid={!!errors.email}
                                            aria-describedby={errors.email ? 'cf-email-err' : undefined}
                                            className={`${inputBase} ${errors.email ? 'border-red-300 focus:ring-red-300/60 focus:border-red-400' : 'border-gray-200'}`}
                                        />
                                        {errors.email && (
                                            <p id="cf-email-err" role="alert" className="flex items-center gap-1 text-xs text-red-500 mt-1.5">
                                                <XIcon className="w-3 h-3" aria-hidden="true" />{errors.email}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {/* Row 2: Subject */}
                                <div className="mb-4">
                                    <label htmlFor="cf-subject" className="block text-[11px] font-bold text-gray-500 mb-1.5 uppercase tracking-[0.12em]">
                                        Subject <span className="text-red-400" aria-hidden="true">*</span>
                                    </label>
                                    <input
                                        id="cf-subject"
                                        name="subject"
                                        type="text"
                                        value={form.subject}
                                        onChange={handleChange}
                                        placeholder="What's this regarding?"
                                        aria-required="true"
                                        aria-invalid={!!errors.subject}
                                        aria-describedby={errors.subject ? 'cf-subject-err' : undefined}
                                        className={`${inputBase} ${errors.subject ? 'border-red-300 focus:ring-red-300/60 focus:border-red-400' : 'border-gray-200'}`}
                                    />
                                    {errors.subject && (
                                        <p id="cf-subject-err" role="alert" className="flex items-center gap-1 text-xs text-red-500 mt-1.5">
                                            <XIcon className="w-3 h-3" aria-hidden="true" />{errors.subject}
                                        </p>
                                    )}
                                </div>

                                {/* Row 3: Message */}
                                <div className="mb-6">
                                    <label htmlFor="cf-message" className="block text-[11px] font-bold text-gray-500 mb-1.5 uppercase tracking-[0.12em]">
                                        Message <span className="text-red-400" aria-hidden="true">*</span>
                                    </label>
                                    <textarea
                                        id="cf-message"
                                        name="message"
                                        rows={5}
                                        value={form.message}
                                        onChange={handleChange}
                                        placeholder="Tell me about your project, opportunity, or just say hello..."
                                        aria-required="true"
                                        aria-invalid={!!errors.message}
                                        aria-describedby={errors.message ? 'cf-message-err' : undefined}
                                        className={`${inputBase} resize-none ${errors.message ? 'border-red-300 focus:ring-red-300/60 focus:border-red-400' : 'border-gray-200'}`}
                                    />
                                    {errors.message && (
                                        <p id="cf-message-err" role="alert" className="flex items-center gap-1 text-xs text-red-500 mt-1.5">
                                            <XIcon className="w-3 h-3" aria-hidden="true" />{errors.message}
                                        </p>
                                    )}
                                </div>

                                {/* Submit button */}
                                <button
                                    type="submit"
                                    disabled={sendStatus === 'sending'}
                                    aria-disabled={sendStatus === 'sending'}
                                    aria-label={sendStatus === 'sending' ? 'Sending your message...' : 'Send message'}
                                    className={`relative w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-bold text-white transition-all duration-200 overflow-hidden focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                                        sendStatus === 'sending'
                                            ? 'bg-blue-400 cursor-not-allowed opacity-80'
                                            : 'bg-blue-600 hover:bg-blue-700 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99]'
                                    }`}
                                >
                                    {/* Ripple effect */}
                                    {ripple && (
                                        <span
                                            className="absolute inset-0 bg-white/20 animate-ping rounded-full"
                                            aria-hidden="true"
                                        />
                                    )}
                                    {sendStatus === 'sending' ? (
                                        <>
                                            <SpinnerIcon className="w-4 h-4 animate-spin" aria-hidden="true" />
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            <SendIcon className="w-4 h-4" aria-hidden="true" />
                                            Send Message
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};


const App: React.FC = () => {
    const [activeSection, setActiveSection] = useState('about');
    const [activeTag, setActiveTag] = useState('All');
    const [showAllProjects, setShowAllProjects] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [selectedProject, setSelectedProject] = useState<ProjectType | null>(null);
    const navLinks = [
        { label: "About",                        id: "about-me"       },
        { label: "Skills",                       id: "skills"         },
        { label: "Internships & Training",       id: "training"       },
        { label: "Projects",                     id: "projects"       },
        { label: "Certificates & Certifications",id: "certifications" },
        { label: "Achievements",                 id: "achievements"   },
        { label: "Education",                    id: "education"      },
        { label: "Contact",                      id: "contact"        },
        ...(selectedProject ? [{ label: "Showcase", id: "showcase" }] : []),
    ];
    const [selectedSkill, setSelectedSkill] = useState<SkillDetail | null>(null);
    const [selectedAchievement, setSelectedAchievement] = useState<AchievementType | null>(null);
    const [selectedCertificate, setSelectedCertificate] = useState<QualificationType | null>(null);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isCVModalOpen, setIsCVModalOpen] = useState(false);
    const [isCVPreviewOpen, setIsCVPreviewOpen] = useState(false);
    const [activeCVId, setActiveCVId] = useState<string>(() => localStorage.getItem(CV_ACTIVE_KEY) ?? 'general');
    const headerRef = useRef<HTMLElement>(null);

    const handleCVChange = (id: string) => {
        setActiveCVId(id);
        localStorage.setItem(CV_ACTIVE_KEY, id);
    };

    const openCVSelector = () => {
        setIsCVPreviewOpen(false);
        setIsCVModalOpen(true);
    };

    const openCVPreview = () => {
        setIsCVModalOpen(false);
        setIsCVPreviewOpen(true);
    };

    const currentCV = cvOptions.find(c => c.id === activeCVId && c.status === 'available') ?? cvOptions[0];

    const filteredProjects = activeTag === 'All'
        ? projects
        : projects.filter(p => p.tags.includes(activeTag));
    const hasMoreProjects = filteredProjects.length > 4;
    const visibleProjects = showAllProjects ? filteredProjects : filteredProjects.slice(0, 4);

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, sectionId: string) => {
        e.preventDefault();
        setIsMenuOpen(false);
        const element = document.getElementById(sectionId);
        if (element) {
            const headerOffset = headerRef.current?.clientHeight || 80;
            const elementPosition = element.getBoundingClientRect().top + window.scrollY;
            const offsetPosition = elementPosition - headerOffset;
            window.scrollTo({ top: offsetPosition, behavior: "smooth" });
        }
    };

    const handleProjectSelect = (p: ProjectType) => {
        setSelectedProject(p);
        // Use a small timeout to ensure the DOM has updated and the section is rendered
        setTimeout(() => {
            const element = document.getElementById('showcase');
            if (element) {
                const headerOffset = headerRef.current?.clientHeight || 80;
                const elementPosition = element.getBoundingClientRect().top + window.scrollY;
                const offsetPosition = elementPosition - headerOffset;
                window.scrollTo({ top: offsetPosition, behavior: "smooth" });
            }
        }, 100);
    };

    useEffect(() => {
        const handleIntersect = (entries: IntersectionObserverEntry[]) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        };

        const headerHeight = headerRef.current?.clientHeight || 80;
        const observer = new IntersectionObserver(handleIntersect, {
            rootMargin: `-${headerHeight}px 0px -${window.innerHeight - headerHeight - 1}px`,
        });

        const sections = document.querySelectorAll('main > section');
        sections.forEach(section => observer.observe(section));

        return () => sections.forEach(section => observer.unobserve(section));
    }, []);

    useEffect(() => {
        const onScroll = () => setIsScrolled(window.scrollY > 10);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);
    
    const isExternalLink = (href: string) => href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:');

    return (
        <div className="min-h-screen bg-white text-[#111827] antialiased relative overflow-hidden">
            {/* Skip to main content link for accessibility */}
            <a 
                href="#main-content" 
                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-6 focus:py-3 focus:bg-indigo-600 focus:text-white focus:rounded-full focus:shadow-2xl focus:font-bold"
            >
                Skip to main content
            </a>

            <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
                {/* Pure white navbar with subtle bottom border */}
                <div className={`absolute inset-0 transition-all duration-300 bg-white border-b border-[#E5E7EB] ${
                    isScrolled
                        ? 'shadow-sm'
                        : ''
                }`} aria-hidden="true" />

                <nav className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
                    <div className="flex items-center justify-between h-16">

                        {/* ── Logo ── */}
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); setIsMenuOpen(false); }}
                            className="flex items-center gap-2 flex-shrink-0 group"
                            aria-label="Srujan Kumar Reddy – Back to top"
                        >
                            <span className="w-8 h-8 rounded-lg bg-gray-900 flex items-center justify-center shadow-md group-hover:bg-indigo-600 transition-colors duration-300">
                                <span className="text-white text-xs font-extrabold tracking-tight leading-none">KS</span>
                            </span>

                        </a>

                        {/* ── Desktop nav links (center) ── */}
                        <ul className="hidden lg:flex items-center gap-1" role="list">
                            {navLinks.map(({ label, id }) => {
                                const isActive = activeSection === id;
                                return (
                                    <li key={id}>
                                        <a
                                            href={`#${id}`}
                                            onClick={(e) => handleNavClick(e, id)}
                                            aria-current={isActive ? 'page' : undefined}
                                            className={`
                                                relative px-3.5 py-2 text-sm font-medium rounded-lg
                                                transition-all duration-200
                                                ${isActive
                                                    ? 'text-indigo-600 bg-gray-50'
                                                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                                                }
                                            `}
                                        >
                                            {label}
                                            {/* Active underline indicator */}
                                            {isActive && (
                                                <span className="absolute bottom-0.5 left-3.5 right-3.5 h-[2px] bg-indigo-500 rounded-full" aria-hidden="true" />
                                            )}
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>

                        {/* ── Right side: theme toggle + mobile hamburger ── */}
                        <div className="flex items-center gap-2">
                            {/* Theme toggle placeholder */}
                            <button
                                aria-label="Toggle theme"
                                className="hidden sm:flex w-9 h-9 items-center justify-center rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-all duration-200"
                            >
                                <svg className="w-4.5 h-4.5 w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </button>

                            {/* Mobile hamburger */}
                            <button
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className="lg:hidden flex w-9 h-9 items-center justify-center rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-all duration-200"
                                aria-label="Toggle menu"
                                aria-expanded={isMenuOpen}
                                aria-controls="mobile-menu"
                            >
                                {isMenuOpen
                                    ? <XIcon className="w-5 h-5" aria-hidden="true" />
                                    : <MenuIcon className="w-5 h-5" aria-hidden="true" />
                                }
                            </button>
                        </div>
                    </div>

                    {/* ── Mobile menu ── */}
                    <div
                        id="mobile-menu"
                        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'}`}
                    >
                        <ul className="flex flex-col gap-1 pb-4 pt-2" role="list">
                            {navLinks.map(({ label, id }) => {
                                const isActive = activeSection === id;
                                return (
                                    <li key={id}>
                                        <a
                                            href={`#${id}`}
                                            onClick={(e) => handleNavClick(e, id)}
                                            aria-current={isActive ? 'page' : undefined}
                                            className={`
                                                flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
                                                ${isActive
                                                    ? 'bg-indigo-50 text-indigo-600'
                                                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                                                }
                                            `}
                                        >
                                            {isActive && <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 flex-shrink-0" aria-hidden="true" />}
                                            {label}
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </nav>
            </header>

            <main id="main-content" className="container mx-auto px-4 pt-20 md:pt-20 pb-16 relative z-10 bg-white">
                <section id="about" className="relative pt-10 sm:pt-16 lg:pt-20 pb-16 sm:pb-24 bg-white">
                    <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">

                        {/* ══════════════════════════════════════
                            LEFT COLUMN — Text content & CV Controls
                        ══════════════════════════════════════ */}
                        <div className="flex-1 lg:w-[56%] flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">

                            {/* Greeting */}
                            <p
                                className="text-base sm:text-lg font-semibold text-gray-600 mb-2 animate-fade-in-up"
                                style={{ animationDelay: '0ms' }}
                            >
                                Hi, I&apos;m
                            </p>

                            {/* Main heading */}
                            <h1
                                className="text-4xl sm:text-5xl md:text-6xl lg:text-5xl xl:text-[3.5rem] font-extrabold tracking-tight leading-[1.1] text-gray-950 mb-4 animate-fade-in-up"
                                style={{ animationDelay: '80ms' }}
                            >
                                Kindikeri Srujan Kumar Reddy
                            </h1>

                            {/* Professional introduction */}
                            <p
                                className="text-sm sm:text-base md:text-lg font-semibold text-gray-700 mb-5 animate-fade-in-up"
                                style={{ animationDelay: '160ms' }}
                            >
                                Data Science &amp; Data Engineering Enthusiast | AI &amp; Machine Learning | Software Developer
                            </p>

                            {/* Description */}
                            <p
                                className="max-w-[600px] text-base md:text-lg text-[#4B5563] leading-relaxed mb-7 animate-fade-in-up"
                                style={{ animationDelay: '240ms' }}
                            >
                                I&apos;m a Computer Science and Engineering student specializing in Data Science and Data Engineering at Lovely Professional University. I enjoy building intelligent applications, developing scalable software systems, solving real-world problems, and working with data engineering, machine learning and cloud technologies.
                            </p>

                            {/* Social icons */}
                            <div
                                className="flex items-center gap-3 mb-7 animate-fade-in-up"
                                style={{ animationDelay: '300ms' }}
                                aria-label="Social profiles"
                            >
                                {/* GitHub */}
                                <a
                                    href={GITHUB_PROFILE_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="GitHub Profile"
                                    title="GitHub"
                                    className="group relative w-11 h-11 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm text-gray-700 hover:text-blue-600 hover:border-blue-400 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <GithubIcon className="w-5 h-5" aria-hidden="true" />
                                    <span className="absolute -top-9 left-1/2 -translate-x-1/2 px-2 py-1 bg-gray-900 text-white text-xs font-semibold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none" role="tooltip">GitHub</span>
                                </a>

                                {/* LinkedIn */}
                                <a
                                    href="https://www.linkedin.com/in/kindiekri-srujan/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="LinkedIn Profile"
                                    title="LinkedIn"
                                    className="group relative w-11 h-11 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm text-gray-700 hover:text-blue-600 hover:border-blue-400 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <LinkedInIcon className="w-5 h-5" aria-hidden="true" />
                                    <span className="absolute -top-9 left-1/2 -translate-x-1/2 px-2 py-1 bg-gray-900 text-white text-xs font-semibold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none" role="tooltip">LinkedIn</span>
                                </a>

                                {/* Email */}
                                <a
                                    href="mailto:kindikerisr@gmail.com"
                                    aria-label="Send Email"
                                    title="Email"
                                    className="group relative w-11 h-11 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm text-gray-700 hover:text-blue-600 hover:border-blue-400 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <MailIcon className="w-5 h-5" aria-hidden="true" />
                                    <span className="absolute -top-9 left-1/2 -translate-x-1/2 px-2 py-1 bg-gray-900 text-white text-xs font-semibold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none" role="tooltip">Email</span>
                                </a>

                                {/* Personal Website */}
                                <a
                                    href="#about"
                                    onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                                    aria-label="Personal Website"
                                    title="Personal Website"
                                    className="group relative w-11 h-11 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm text-gray-700 hover:text-blue-600 hover:border-blue-400 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                                        <circle cx="12" cy="12" r="10" />
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
                                    </svg>
                                    <span className="absolute -top-9 left-1/2 -translate-x-1/2 px-2 py-1 bg-gray-900 text-white text-xs font-semibold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none" role="tooltip">Website</span>
                                </a>
                            </div>

                            {/* CV Action Buttons */}
                            <div
                                className="flex flex-wrap justify-center lg:justify-start gap-3 mb-4 animate-fade-in-up"
                                style={{ animationDelay: '360ms' }}
                            >
                                {/* Preview CV */}
                                <button
                                    type="button"
                                    onClick={openCVPreview}
                                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-white text-gray-900 text-sm font-bold rounded-full border border-gray-200 shadow-sm hover:bg-gray-50 hover:border-gray-300 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
                                >
                                    <ExternalLinkIcon className="w-4 h-4 text-gray-700" aria-hidden="true" />
                                    <span>Preview CV</span>
                                </button>

                                {/* Download CV */}
                                <a
                                    href={currentCV.downloadUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    download={currentCV.downloadFilename}
                                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-blue-600 text-white text-sm font-bold rounded-full shadow-sm hover:bg-blue-700 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                                >
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V3" />
                                    </svg>
                                    <span>Download CV</span>
                                </a>
                            </div>

                            {/* Active CV Selector */}
                            <div
                                className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 animate-fade-in-up"
                                style={{ animationDelay: '420ms' }}
                            >
                                <span className="text-xs font-semibold text-gray-500">Active CV:</span>
                                <CVPillTrigger
                                    activeId={currentCV.id}
                                    onClick={openCVSelector}
                                    isOpen={isCVModalOpen}
                                />
                            </div>
                        </div>

                        {/* ══════════════════════════════════════
                            RIGHT COLUMN — Profile photo
                        ══════════════════════════════════════ */}
                        <div
                            className="lg:w-[44%] flex items-center justify-center order-1 lg:order-2 animate-fade-in-up"
                            style={{ animationDelay: '200ms' }}
                        >
                            <div className="relative">
                                {/* Subtle light blue/cyan outer ring + soft shadow */}
                                <div className="p-2 rounded-full bg-cyan-100/90 ring-1 ring-cyan-200/80 shadow-[0_20px_50px_rgba(6,182,212,0.16)]">
                                    {/* White inner border */}
                                    <div className="p-1.5 rounded-full bg-white">
                                        {/* Circular profile image */}
                                        <div className="overflow-hidden rounded-full">
                                            <img
                                                src="/profile.PNG"
                                                alt="Kindikeri Srujan Kumar Reddy"
                                                referrerPolicy="no-referrer"
                                                className="w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-[340px] lg:h-[340px] xl:w-[370px] xl:h-[370px] rounded-full object-cover object-top"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ══════════════════════════════════════
                    ABOUT ME SECTION
                ══════════════════════════════════════ */}
                <AboutMe />

                <section id="skills" className="py-12 sm:py-20">
                    <div className="text-center mb-12 sm:mb-16">
                        <p className="text-sm font-semibold text-indigo-500 uppercase tracking-widest">Capabilities</p>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mt-2">Technological DNA</h2>
                        <p className="mt-2 text-gray-500 text-sm">Click on any skill to learn more about it</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                        <SkillCard icon={<CodeIcon className="w-6 h-6 md:w-7 md:h-7 text-indigo-500"/>} title="Languages" skills={skills.languages} onSkillClick={(skill) => setSelectedSkill(skillDetails[skill])} />
                        <SkillCard icon={<BriefcaseIcon className="w-6 h-6 md:w-7 md:h-7 text-indigo-500"/>} title="Data Science & ML" skills={skills.backend} onSkillClick={(skill) => setSelectedSkill(skillDetails[skill])} />
                        <SkillCard icon={<WrenchIcon className="w-6 h-6 md:w-7 md:h-7 text-indigo-500"/>} title="Tools & Platforms" skills={skills.tools} onSkillClick={(skill) => setSelectedSkill(skillDetails[skill])} />
                        <SkillCard icon={<BrainIcon className="w-6 h-6 md:w-7 md:h-7 text-indigo-500"/>} title="Soft Skills" skills={skills.softSkills} onSkillClick={(skill) => setSelectedSkill(skillDetails[skill])} />
                    </div>
                </section>

                {/* ── Internships & Professional Training ──────────── */}
                <section id="training" className="py-12 sm:py-20">
                    <div className="text-center mb-12 sm:mb-16 max-w-2xl mx-auto">
                        <p className="text-sm font-semibold text-indigo-500 uppercase tracking-widest">Experience</p>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mt-2">
                            Internships &amp; Professional Training
                        </h2>
                        <p className="mt-4 text-base text-gray-500 leading-relaxed">
                            Industry-oriented training programs, internships, and hands-on learning experiences that strengthened my technical and problem-solving skills.
                        </p>
                    </div>
                    <div className="max-w-[1000px] mx-auto space-y-7">
                        {trainings.map((t, i) => (
                            <TrainingCard key={t.id} {...t} index={i} />
                        ))}
                    </div>
                </section>

                <section id="projects" className="py-12 sm:py-20">
                    <div className="text-center mb-12 sm:mb-16">
                        <p className="text-sm font-semibold text-indigo-500 uppercase tracking-widest">Portfolio</p>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mt-2">Featured Projects</h2>
                    </div>
                    
                    <div className="flex justify-start md:justify-center overflow-x-auto whitespace-nowrap gap-2 md:gap-3 mb-12 pb-4 -mx-4 px-4 md:flex-wrap md:whitespace-normal">
                        {allTags.map(tag => (
                            <button
                                key={tag}
                                onClick={() => {
                                    setActiveTag(tag);
                                    setShowAllProjects(false);
                                }}
                                className={`px-4 md:px-5 py-2 text-xs md:text-sm font-semibold rounded-full transition-all duration-300 shadow-sm border ${ activeTag === tag ? 'bg-gray-900 text-white border-transparent' : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-100' }`}
                            >
                                {tag}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 transition-all duration-500">
                        {visibleProjects.map((p, index) => (
                            <ProjectCard key={p.title} {...p} index={index} onSelect={() => handleProjectSelect(p)} />
                        ))}
                    </div>

                    <div className="mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                        {hasMoreProjects && (
                            <button
                                type="button"
                                onClick={() => setShowAllProjects(prev => !prev)}
                                aria-expanded={showAllProjects}
                                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0F172A] hover:bg-[#1E293B] text-white text-sm font-bold shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-slate-700 focus:ring-offset-2"
                            >
                                <span>{showAllProjects ? 'Show Less' : 'View More Projects'}</span>
                                <svg
                                    className={`w-4 h-4 transition-transform duration-200 ${showAllProjects ? 'rotate-180' : ''}`}
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={2.2}
                                    aria-hidden="true"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                        )}

                        <a
                            href={GITHUB_PROFILE_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-white text-gray-900 text-sm font-bold border border-[#E5E7EB] shadow-sm hover:bg-gray-50 hover:border-gray-300 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
                        >
                            <GithubIcon className="w-4 h-4 text-gray-800" aria-hidden="true" />
                            <span>GitHub Profile</span>
                        </a>
                    </div>
                </section>

                {selectedProject && (
                    <div className="animate-in fade-in zoom-in-95 duration-500">
                        <ProjectShowcase activeProject={selectedProject} onClose={() => setSelectedProject(null)} />
                    </div>
                )}

                {/* ── Certificates & Certifications ── */}
                <section id="certifications" className="py-12 sm:py-20">
                    <div className="text-center mb-12">
                        <p className="text-sm font-semibold text-indigo-500 uppercase tracking-widest">Certifications</p>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mt-2 mb-4">
                            Certificates &amp; Certifications
                        </h2>
                        <p className="text-gray-500 max-w-xl mx-auto text-base">
                            Professional certifications and credentials showcasing continuous learning and expertise development.
                        </p>
                    </div>
                    <CertificatesCarousel />
                </section>

                <section id="achievements" className="py-12 sm:py-20" aria-labelledby="achievements-heading">
                    <div className="text-center mb-12 sm:mb-16">
                        <p className="text-sm font-semibold text-indigo-500 uppercase tracking-widest">Achievements</p>
                        <h2 id="achievements-heading" className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mt-2 mb-4">
                            Achievements
                        </h2>
                        <p className="text-gray-500 max-w-2xl mx-auto text-base">
                            Key accomplishments highlighting technical expertise, certifications, leadership, coding achievements, and competitive success.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {achievements.map((a, i) => (
                            <AchievementCard key={a.title} {...a} index={i} />
                        ))}
                    </div>
                </section>

                <section id="education" className="py-12 sm:py-20" aria-labelledby="education-heading">
                    {/* Two-column layout: sticky left panel + scrollable timeline */}
                    <div className="flex flex-col lg:flex-row lg:gap-16 xl:gap-20">

                        {/* ── Left column: sticky title (30%) ── */}
                        <div className="lg:w-[30%] xl:w-[28%] flex-shrink-0 mb-10 lg:mb-0">
                            <div className="lg:sticky lg:top-20">
                                <p className="text-sm font-semibold text-indigo-500 uppercase tracking-widest mb-3">Education</p>
                                <h2
                                    id="education-heading"
                                    className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 leading-tight mb-4"
                                >
                                    Education
                                </h2>
                                <p className="text-gray-500 text-base leading-relaxed max-w-xs">
                                    My academic journey and qualifications.
                                </p>

                                {/* Decorative accent block */}
                                <div className="mt-8 hidden lg:block" aria-hidden="true">
                                    <div className="w-12 h-1 rounded-full bg-indigo-400 mb-2" />
                                    <div className="w-8 h-1 rounded-full bg-indigo-200" />
                                </div>
                            </div>
                        </div>

                        {/* ── Right column: timeline (70%) ── */}
                        <div className="flex-1">
                            {education.map((e, i) => (
                                <EducationCard
                                    key={e.institution}
                                    {...e}
                                    index={i}
                                    isLast={i === education.length - 1}
                                />
                            ))}
                        </div>
                    </div>
                </section>

                <section id="lifeflow" className="py-12 sm:py-20 lg:py-32">
                    <div className="bg-white rounded-3xl md:rounded-[2.5rem] p-6 sm:p-12 md:p-16 border border-[#E5E7EB] shadow-sm relative overflow-hidden">
                        <div className="relative z-10 flex flex-col lg:flex-row items-stretch justify-between gap-12">
                            <div className="lg:max-w-xl text-center lg:text-left flex flex-col justify-center">
                                <p className="text-sm font-semibold text-indigo-500 uppercase tracking-widest mb-4">FEATURED PROJECT</p>
                                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#0F172A] mb-6">LifeFlow – Personal Life Management Platform</h2>
                                <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                                    LifeFlow is an all-in-one personal productivity and life management platform designed to bring tasks, notes, habits, expenses, analytics, and everyday activities into one unified workspace. Built with a modern, offline-first architecture, LifeFlow helps users organize their personal and professional lives across web, desktop, and mobile.
                                </p>
                                <div className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4">
                                    <a
                                        href="http://172.198.128.166/login"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-grow sm:flex-grow-0 inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-gray-900 text-white font-bold rounded-full hover:bg-gray-700 transition-all duration-300 shadow-lg transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-gray-700 focus:ring-offset-2"
                                    >
                                        <span>Visit LifeFlow</span>
                                        <ExternalLinkIcon className="w-5 h-5" aria-hidden="true" />
                                    </a>
                                </div>
                            </div>
                            <div className="w-full lg:w-1/3 min-w-[300px]">
                                <div className="h-full bg-white p-6 sm:p-8 rounded-3xl shadow-inner border border-gray-100 space-y-5">
                                    <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                                        <SparkIcon className="w-6 h-6 text-indigo-500" aria-hidden="true" />
                                        LifeFlow Features
                                    </h3>
                                    <ul className="space-y-3">
                                        {lifeFlowFeatures.map((feature, i) => (
                                            <li key={i} className="flex items-start gap-3 text-gray-600">
                                                <div className="mt-1.5 w-1.5 h-1.5 bg-indigo-500 rounded-full flex-shrink-0"></div>
                                                <span className="text-sm md:text-base font-medium">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                
                <div id="vision" className="px-4 my-16">
                    <div className="bg-gray-900 text-white rounded-3xl md:rounded-[2.5rem] p-8 sm:p-10 md:p-20 text-center mx-auto max-w-6xl relative overflow-hidden">
                         <div className="absolute -bottom-10 -right-10 w-40 h-40 border-4 border-indigo-500/30 rounded-full"></div>
                         <div className="absolute -top-10 -left-10 w-40 h-40 border-4 border-indigo-500/30 rounded-full"></div>
                         <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Technical Vision</h2>
                         <p className="max-w-xl mx-auto mt-4 text-gray-300">
                             Committed to developing robust, ethical AI solutions and scalable systems that unlock data-driven insights.
                         </p>
                         <p className="mt-8 font-semibold tracking-widest text-indigo-400">
                             LET'S INNOVATE TOGETHER
                         </p>
                    </div>
                </div>

                <ContactSection />
            </main>
            
            <footer className="border-t border-[#E5E7EB] bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-6">

                        {/* Left: logo + copyright */}
                        <div className="flex flex-col items-center sm:items-start gap-1.5">
                            <div className="flex items-center gap-2">
                                <span className="w-7 h-7 rounded-md bg-gray-900 flex items-center justify-center">
                                    <span className="text-white text-[10px] font-extrabold tracking-tight">SA</span>
                                </span>
                                <span className="text-sm font-bold text-gray-900">Srujan Kumar Reddy</span>
                            </div>
                            <p className="text-xs text-gray-400">
                                &copy; {new Date().getFullYear()} Kindikeri Srujan Kumar Reddy. All rights reserved.
                            </p>
                        </div>

                        {/* Right: social links */}
                        <div className="flex items-center gap-3" aria-label="Social links">
                            <a
                                href="mailto:kindikerisr@gmail.com"
                                aria-label="Email"
                                className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:text-indigo-600 hover:border-indigo-300 hover:bg-indigo-50 transition-all duration-200"
                            >
                                <MailIcon className="w-4 h-4" aria-hidden="true" />
                            </a>
                            <a
                                href="https://www.linkedin.com/in/kindiekri-srujan/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:text-indigo-600 hover:border-indigo-300 hover:bg-indigo-50 transition-all duration-200"
                            >
                                <LinkedInIcon className="w-4 h-4" aria-hidden="true" />
                            </a>
                            <a
                                href={GITHUB_PROFILE_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                                className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:text-gray-900 hover:border-gray-400 hover:bg-gray-50 transition-all duration-200"
                            >
                                <GithubIcon className="w-4 h-4" aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                </div>
            </footer>

            <SkillModal skill={selectedSkill} onClose={() => setSelectedSkill(null)} />
            <AchievementModal achievement={selectedAchievement} onClose={() => setSelectedAchievement(null)} />
            <CertificateModal certificate={selectedCertificate} onClose={() => setSelectedCertificate(null)} />
            {isCVModalOpen && (
                <CVSelectorModal
                    activeId={activeCVId}
                    onChange={handleCVChange}
                    onClose={() => setIsCVModalOpen(false)}
                />
            )}
            {isCVPreviewOpen && (
                <CVPreviewModal
                    cv={currentCV}
                    onClose={() => setIsCVPreviewOpen(false)}
                />
            )}
        </div>
    );
};

export default App;
