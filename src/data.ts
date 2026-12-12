export const me = {
  name: "Manoj P M",
  role: "AI Engineer · Full Stack Developer · Creative Technologist",
  tagline: "Explainable AI, LLM pipelines and full-stack products, built with intent.",
  city: "Mysuru, Karnataka, India",
  email: "knownasyuva@gmail.com",
  github: "https://github.com/manojpm-ai",
  linkedin: "https://www.linkedin.com/in/pmmanoj55x",
  summary:
    "B.E. Computer Science & Engineering (AI) student at Maharaja Institute of Technology, Mysore (Class of 2028). I build explainable AI systems, LLM pipelines and full-stack web apps that turn research ideas into practical software. Open to AI, ML, LLM and full-stack internships.",
};

export const projects = [
  {
    title: "AI-Powered Smart Evaluation System",
    stack: "Python · OCR · LLMs · FastAPI · React · Vite · SQLite",
    text: "Grades handwritten answer scripts: OCR extracts the text and the USN, then an LLM scores each answer against the question paper, model answers and course material. Faculty review rubric feedback and cohort analytics in a dashboard.",
    link: "",
  },
  {
    title: "Faculty Review System",
    stack: "TypeScript · React · Vite · Node · Express · MongoDB Atlas · Gemini",
    text: "Multi-role feedback platform for students, faculty, HODs and the Principal. Moved from localStorage to a REST API with five Mongoose schemas, role-based dashboards and Gemini-assisted evaluation.",
    link: "https://github.com/manojpm-ai/Faculty-Review-System",
  },
  {
    title: "Loan Approval System",
    stack: "Python · Scikit-Learn · Pickle",
    text: "Supervised learning pipeline that predicts loan eligibility. Training (train.py) is separated from the app runtime (app.py) through a serialized model.",
    link: "https://github.com/manojpm-ai/loan-approval-system",
  },
];

export const skills: Record<string, string[]> = {
  Languages: ["Python", "TypeScript", "JavaScript", "C++", "C", "Java", "SQL"],
  "AI & ML": ["LLMs", "Explainable AI", "NLP", "Computer Vision", "OCR", "PyTorch", "TensorFlow", "Scikit-Learn", "OpenCV", "Gemini API"],
  Frontend: ["React", "Next.js", "Vite", "Tailwind CSS", "HTML5", "CSS3"],
  "Backend & DB": ["FastAPI", "Node.js", "Express.js", "REST APIs", "MongoDB Atlas", "MySQL", "SQLite"],
  Tools: ["Docker", "Git", "GitHub", "Linux", "Postman", "Figma", "VS Code"],
};

export const education = {
  school: "Maharaja Institute of Technology, Mysore",
  degree: "B.E. Computer Science & Engineering (Artificial Intelligence)",
  years: "2024 - 2028 (expected)",
  coursework: "DSA, Algorithms & Complexity, Operating Systems, Databases, Linear Algebra for ML, Probability, OOP, NLP, Computer Vision",
};

export const certs = [
  "Combinatorics and Probability - UC San Diego & HSE",
  "Linear Algebra for ML & AI - BITS Pilani",
  "Introduction to Databases - Meta",
  "Algorithms and Complexity - University of London",
  "Data Structures and Algorithms - Microsoft",
  "Operating System Foundations - Infosec",
  "Introduction to AI - Google",
  "Programming with C++ - Simplilearn",
];
