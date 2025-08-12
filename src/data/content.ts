export const content = {
  hero: {
    name: "Lakshman Sai Elisetty",
    title: "Aspiring Software Developer | Full Stack Enthusiast",
    tagline: "Building thoughtful, performant web experiences with modern tools.",
  },
  about: {
    from: "Madanapalle, Andhra Pradesh",
    education: {
      degree: "B.Tech in Computer Science Engineering",
      college: "Madanapalle Institute of Technology & Science",
      years: "2022–2026",
      cgpa: "8.91",
    },
    skills: [
      "Python",
      "Java",
      "HTML",
      "CSS",
      "JavaScript",
      "MySQL",
      "MongoDB",
      "Data Structures & Algorithms",
      "DBMS",
    ],
    interpersonal: ["Management", "Decision Making", "Adaptability"],
  },
  experience: [
    {
      company: "Slash Mark",
      role: "Full Stack Development Intern",
      period: "May–July 2024",
      highlights: [
        "End-to-end web application development using HTML, CSS, JavaScript, React.js, Node.js, Express.js, MongoDB",
        "Built and deployed responsive, user-friendly applications",
        "Worked with RESTful APIs, database design, Git/GitHub",
      ],
    },
    {
      company: "Microsoft Initiative | Edunet Foundation (AICTE)",
      role: "AI Intern – Foundations of Artificial Intelligence",
      period: "April 2025 – May 2025",
      highlights: [
        "Completed a 4-week internship focusing on core AI, machine learning, and deep learning",
        "Hands-on with Generative AI on Azure, including Computer Vision and Custom Vision demos",
        "Built practical projects using neural networks and deep learning",
        "Accessed curated learning on Microsoft Learn and joined interactive masterclasses",
      ],
    },
  ],
  projects: [
    {
      title: "AI-Powered Study Assistant",
      description:
        "A productivity tool to reduce procrastination with smart scheduling and distraction blocking.",
      features: [
        "Smart scheduling",
        "Distraction blocking",
        "Calendar-based task management",
      ],
      tech: ["Python", "React Native", "Node.js", "OpenCV"],
      github: undefined,
      demo: undefined,
    },
    {
      title: "Posture Detection System",
      description:
        "Real-time upper body posture monitoring using OpenCV and MediaPipe Pose to detect slouching and head tilt, providing warnings for sustained poor posture. Duration: 20 days. Environment: Windows. Role: Developer (Individual).",
      features: [
        "Real-time upper body posture monitoring",
        "Detect slouching and head tilt",
        "Real-time feedback with warning mechanism",
      ],
      tech: ["Python", "OpenCV", "MediaPipe", "Windows"],
      github: undefined,
      demo: undefined,
    },
  ],
  achievements: {
    highlights: [
      "180+ problems solved on LeetCode & GeeksforGeeks",
      "5-Star HackerRank badges in Python & Problem Solving",
      "Qualified GATE CS 2025",
      "Coding contest awards",
    ],
    certifications: [
      "Python Bootcamp (Udemy)",
      "Java (GeeksforGeeks)",
      "SQL (HackerRank)",
    ],
  },
  contact: {
    email: "elisettylakshmansai@gmail.com",
    linkedin: "https://www.linkedin.com/in/elisetty-lakshman-sai-741b73262?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    github: "https://github.com/Lakshmansai5551",
    location: "Madanapalle, Andhra Pradesh",
  },
} as const;
