const cvData = {
  name: "Bryan Juanacio",
  title: "Software Engineer",
  yearsExperience: "7+",
  photo: "https://bojuan.dev/pictures/bryan-juanacio.webp",
  email: "bryan-juanacio@bojuan.dev",
  phone: "+593 999 809 045",
  website: "bojuan.dev",
  github: "github.com/bojuandev",
  linkedin: "Bryan Juanacio Lalangui",
  location: "Quito - Ecuador",
  summary: `I'm a Software Engineer with great skills in UX/UI. I have 7+ years of experience building quality software with multiples companies. My main technologies include React, React Native, TypeScript, Next.js, and Node.js. I also work with modern backends like Convex, Firebase, and Supabase. I have developed AI-powered features including AI chatbots, audio generation, and video tools.`,

  experience: [
    {
      company: "CondorSoft",
      position: "Senior Full Stack Developer",
      period: "Dec 2025 - Currently",
      description: "Building web and mobile applications using TypeScript, React, React Native, Convex, Firebase, and Supabase. AI-first company leveraging Claude, Cursor, and OpenCode.",
      isCurrent: true
    },
    {
      company: "bojuanDev",
      position: "Full stack Developer / UX Engineer",
      period: "Apr 2018 - Nov 2025",
      description: "Freelance development with focus on user experience. Quality software development for multiple clients.",
      isCurrent: false
    },
    {
      company: "Banco Pichincha",
      position: "Frontend Developer Leader",
      period: "Jul 2022 - Apr 2025",
      description: "Led the development of Banco Pichincha's Design System. Maintained and automated front-end projects using libraries and metaframeworks.",
      isCurrent: false
    },
    {
      company: "Devsu",
      position: "Frontend Developer",
      period: "Oct 2021 - Jun 2022",
      description: "Web development using React and Next.js. Microservices with TypeScript and AWS. Worked with Unicorn company Kushki.",
      isCurrent: false
    },
    {
      company: "Itzam",
      position: "Full stack developer",
      period: "Apr 2019 - Oct 2021",
      description: "Development of web and mobile applications using React, React Native, Node.js, and Flutter.",
      isCurrent: false
    }
  ],

  projects: [
    {
      name: "Our Llacta",
      description: "3D Virtual Cultural Tour - Immersive experience showcasing Ecuadorian Shuar heritage with interactive 3D environment.",
      technologies: ["Next.js", "Three.js", "AI"],
      link: "https://our-llacta.bojuan.dev",
      showLink: true
    },
    {
      name: "Atlas San Juan",
      description: "Map-centric tourism web app for San Juan de Riobamba with interactive 3D maps and POI discovery.",
      technologies: ["Next.js", "Three.js", "AI"],
      link: "https://atlas-san-juan.vercel.app",
      showLink: true
    },
    {
      name: "Scoreboard EcuaVoley",
      description: "Real-time scoreboard app for EcuaVoley game with match statistics tracking.",
      technologies: ["React Native", "Expo"],
      link: "https://play.google.com/store/apps/details?id=com.anonymous.scoreboardecuavoley",
      showLink: true
    }
  ],

  education: [
    {
      degree: "Master's in User Experience Design",
      institution: "International University of La Rioja"
    },
    {
      degree: "Computer Graphic Engineer",
      institution: "Central University of Ecuador"
    }
  ],

  technologies: [
    "TypeScript",
    "JavaScript",
    "React",
    "Next.js",
    "React Native",
    "Node.js",
    "Firebase",
    "Supabase",
    "Convex",
    "Tailwind CSS",
    "Three.js",
    "Figma",
    "Git",
    "AWS",
    "AI Integration"
  ],

  languages: [
    { name: "Spanish", level: "Native" },
    { name: "English", level: "Intermediate - B2" }
  ]
};

module.exports = cvData;
