
const projects = [
  {
    id: "restaurant",
    number: "01",
    title: "Restaurant Website",
    category: "Full-Stack Web Development",
    description: "A dynamic restaurant website developed as an academic project.",
    overview: "This project was developed during my university studies to practice building dynamic websites and connecting web pages with a MySQL database.",
    role: "Web Developer",

    images: [
      `${process.env.PUBLIC_URL}/images/restaurant.png`,
      `${process.env.PUBLIC_URL}/images/restaurant2.png`,
      `${process.env.PUBLIC_URL}/images/restaurant3.png`,
      `${process.env.PUBLIC_URL}/images/restaurant4.png`
    ],

    features: [
      "Dynamic website content",
      "Database integration",
      "Responsive user interface"
    ],
    technologies: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"]
  },

  {
    id: "trendy-vibes",
    number: "02",
    title: "Trendy Vibes",
    category: "E-Commerce Development",
    description: "A clothing e-commerce website designed to showcase products through a modern and user-friendly shopping interface.",
    overview: "This project was developed during my university studies to practice building dynamic websites and connecting web pages with a MySQL database.",
    role: "Web Developer",

    images: [
      `${process.env.PUBLIC_URL}/images/trendy.png`,
    ],

    features: [
      "Dynamic website content",
      "Database integration",
      "Responsive user interface"
    ],
    technologies: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"]
  },

  {
    id: "digital-menu",
    number: "03",
    title: "Digital Menu",
    category: "Frontend Development",
    description: "A modern digital restaurant menu concept with organized food categories and an elegant responsive interface.",
    overview: "A modern restaurant menu developed using React and Bootstrap, focusing on an elegant and responsive user experience.",
    role: "Frontend Developer",

    images: [
      `${process.env.PUBLIC_URL}/images/projects/digital-menu/home.png`,
      `${process.env.PUBLIC_URL}/images/projects/digital-menu/categories.png`,
      `${process.env.PUBLIC_URL}/images/projects/digital-menu/menu-items.png`,
      `${process.env.PUBLIC_URL}/images/projects/digital-menu/details.png`
    ],

    features: [
      "Organized food categories",
      "Interactive menu interface",
      "Responsive design"
    ],
    technologies: ["React", "Bootstrap", "JavaScript", "CSS"]
  }
];

export default projects;
