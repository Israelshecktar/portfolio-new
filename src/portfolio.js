/* Shecktar Technologies - Portfolio Configuration */

// Website related settings
const settings = {
  isSplash: true,
};

//SEO Related settings
const seo = {
  title: "Israel Ewedairo - Senior Solutions Architect & Polyglot Engineer",
  description:
    "Senior Solutions Architect driving digital transformation. I align business strategy with technical execution using Django, Laravel, NestJS, and React to build scalable enterprise systems.",
  og: {
    title: "Israel Ewedairo - Senior Solutions Architect & Polyglot Engineer",
    type: "website",
    url: "https://portfolio-d83y.vercel.app/",
  },
};

//Home Page
const greeting = {
  title: "Shecktar",
  logo_name: "Shecktar",
  nickname: "Israel Ewedairo",
  subTitle:
    "I drive digital transformation by aligning complex business strategies with robust technical solutions. As a Solutions Architect & Software Engineer, I leverage Django, Laravel, NestJS, and React to build world-class, scalable systems that bridge the gap between organizational vision and technical execution.",
  resumeLink: "",
  portfolio_repository: "https://github.com/Israelshecktar/new-portfolio",
  githubProfile: "https://github.com/Israelshecktar",
};

const socialMediaLinks = [
  {
    name: "Github",
    link: "https://github.com/Israelshecktar",
    fontAwesomeIcon: "fa-github",
    backgroundColor: "#181717",
  },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/israel-ewedairo-439bb5240/",
    fontAwesomeIcon: "fa-linkedin-in",
    backgroundColor: "#0077B5",
  },
  {
    name: "Gmail",
    link: "mailto:israelewedairo@gmail.com",
    fontAwesomeIcon: "fa-google",
    backgroundColor: "#D14836",
  },
  {
    name: "X-Twitter",
    link: "https://twitter.com/shecktar",
    fontAwesomeIcon: "fa-x-twitter",
    backgroundColor: "#000000",
  },
];

const skills = {
  data: [
    {
      title: "Solutions Architecture & Software Engineering",
      fileName: "FullStackImg",
      skills: [
        "\u26a1 Designing and building world-class distributed systems using Django, Laravel, NestJS, and React",
        "\u26a1 Developing high-performance, low-level components with SpringBoot and C",
        "\u26a1 Architecting robust relational database schemas for PostgreSQL and MySQL at scale",
        "\u26a1 Leading full-cycle development of production-grade enterprise applications",
      ],
      softwareSkills: [
        {
          skillName: "Python",
          fontAwesomeClassname: "ion-logo-python",
          style: {
            backgroundColor: "transparent",
            color: "#3776AB",
          },
        },
        {
          skillName: "Django",
          fontAwesomeClassname: "simple-icons:django",
          style: {
            color: "#092E20",
          },
        },
        {
          skillName: "JavaScript",
          fontAwesomeClassname: "simple-icons:javascript",
          style: {
            backgroundColor: "#000000",
            color: "#F7DF1E",
          },
        },
        {
          skillName: "ReactJS",
          fontAwesomeClassname: "simple-icons:react",
          style: {
            color: "#61DAFB",
          },
        },
        {
          skillName: "NodeJS",
          fontAwesomeClassname: "devicon-plain:nodejs-wordmark",
          style: {
            color: "#339933",
          },
        },
        {
          skillName: "NestJS",
          fontAwesomeClassname: "simple-icons:nestjs",
          style: {
            color: "#E0234E",
          },
        },
        {
          skillName: "Laravel",
          fontAwesomeClassname: "simple-icons:laravel",
          style: {
            color: "#FF2D20",
          },
        },
        {
          skillName: "Java",
          fontAwesomeClassname: "fab fa-java",
          style: {
            color: "#007396",
          },
        },
        {
          skillName: "SpringBoot",
          fontAwesomeClassname: "simple-icons:springboot",
          style: {
            color: "#6DB33F",
          },
        },
        {
          skillName: "C",
          fontAwesomeClassname: "simple-icons:c",
          style: {
            color: "#A8B9CC",
          },
        },
        {
          skillName: "PostgreSQL",
          fontAwesomeClassname: "simple-icons:postgresql",
          style: {
            color: "#336791",
          },
        },
        {
          skillName: "MySQL",
          fontAwesomeClassname: "simple-icons:mysql",
          style: {
            color: "#4479A1",
          },
        },
      ],
    },
    {
      title: "Cloud Infrastructure & DevOps",
      fileName: "CloudInfraImg",
      skills: [
        "\u26a1 Orchestrating deployments on AWS, Digital Ocean, and Vercel",
        "\u26a1 Configuring on-premise servers and VPS for custom infrastructure requirements",
        "\u26a1 Automating CI/CD pipelines to ensure rapid, reliable, and secure code delivery",
      ],
      softwareSkills: [
        {
          skillName: "AWS",
          fontAwesomeClassname: "simple-icons:amazonaws",
          style: {
            color: "#FF9900",
          },
        },
        {
          skillName: "Digital Ocean",
          fontAwesomeClassname: "simple-icons:digitalocean",
          style: {
            color: "#0080FF",
          },
        },
        {
          skillName: "Vercel",
          fontAwesomeClassname: "simple-icons:vercel",
          style: {
            color: "#000000",
          },
        },
        {
          skillName: "Docker",
          fontAwesomeClassname: "simple-icons:docker",
          style: {
            color: "#1488C6",
          },
        },
        {
          skillName: "Linux",
          fontAwesomeClassname: "simple-icons:linux",
          style: {
            color: "#FCC624",
          },
        },
        {
          skillName: "Nginx",
          fontAwesomeClassname: "simple-icons:nginx",
          style: {
            color: "#009639",
          },
        },
        {
          skillName: "Git",
          fontAwesomeClassname: "simple-icons:git",
          style: {
            color: "#F05032",
          },
        },
      ],
    },
  ],
};

// Education Page
const competitiveSites = {
  competitiveSites: [],
};

const degrees = {
  degrees: [
    {
      title: "African Leadership University",
      subtitle: "BSc Software Engineering",
      logo_path: "alu.png",
      alt_name: "African Leadership University",
      duration: "Completed",
      descriptions: [
        "\u26a1 Mission-driven, project-based curriculum combining core computer science fundamentals with entrepreneurial leadership.",
        "\u26a1 Comprehensive training in full-stack development, data structures, cloud computing, and agile methodologies.",
        "\u26a1 Completed real-world 'Mission' projects delivering tangible impact, emphasizing self-directed learning and peer collaboration.",
      ],
      website_link: "https://www.alueducation.com/",
    },
  ],
};

const certifications = {
  certifications: [
    {
      title: "ITIL v4 Foundation",
      subtitle: "IT Service Management",
      logo_path: "itil.png",
      certificate_link: "",
      alt_name: "Axelos",
      color_code: "#500096",
    },
    {
      title: "AWS Cloud Practitioner",
      subtitle: "- Foundational",
      logo_path: "aws_cloud_practitioner.png",
      certificate_link: "",
      alt_name: "Amazon Web Services",
      color_code: "#FF990099",
    },
    {
      title: "AWS Solutions Architect",
      subtitle: "- Associate",
      logo_path: "aws_solutions_architect.png",
      certificate_link: "",
      alt_name: "Amazon Web Services",
      color_code: "#FF990099",
    },
  ],
};

// Experience Page
const experience = {
  title: "Experience",
  subtitle: "Building Systems That Run Businesses",
  description:
    "I work closely with stakeholders to translate business needs into robust technical systems. My experience spans software engineering, systems architecture, team leadership, and IT operations \u2014 always focused on delivering measurable outcomes.",
  header_image_path: "experience.svg",
  sections: [
    {
      title: "Work",
      work: true,
      experiences: [
        {
          title: "Software Engineer",
          company: "ALX Africa",
          company_url: "https://www.alxafrica.com/",
          logo_path: "alx.png",
          duration: "Present",
          location: "Remote",
          description:
            "Contributing to engineering initiatives focused on building scalable applications and internal tools. Working across the stack with Python, JavaScript, and cloud services to deliver reliable production systems.",
          color: "#D83B01",
        },
        {
          title: "Team Lead \u2014 Software Engineering",
          company: "HouseHunt",
          company_url: "",
          logo_path: "househunt.png",
          duration: "2023",
          location: "Nigeria",
          description:
            "Led the engineering team for a real estate platform. Defined technical architecture, managed the development lifecycle, and delivered a full-stack product from requirements to deployment.",
          color: "#9b1578",
        },
        {
          title: "Software Engineering Intern",
          company: "CodSoft",
          company_url: "https://www.codsoft.in/",
          logo_path: "codsoft.png",
          duration: "Internship",
          location: "Remote",
          description:
            "Built web application features and collaborated with senior engineers on production codebases. Gained hands-on experience with backend development, code review processes, and deployment workflows.",
          color: "#fc1f20",
        },
        {
          title: "IT Specialist",
          company: "Chemical and Allied Products PLC",
          company_url: "https://capplc.com/",
          logo_path: "cap.png",
          duration: "Past",
          location: "Lagos, Nigeria",
          description:
            "Managed IT infrastructure and provided technical support across the organization. Ensured system uptime, handled network administration, and supported internal tooling for business operations.",
          color: "#ff9102",
        },
      ],
    },
  ],
};

// Projects Page
const projectsHeader = {
  title: "Selected Work",
  description:
    "Enterprise apps, internal platforms, and digital products \u2014 built to solve real business problems. Each project represents a production system designed for reliability, scale, and measurable impact.",
  avatar_image_path: "projects_image.svg",
};

const publicationsHeader = {
  title: "Writing & Research",
  description:
    "Technical articles, architecture decisions, and lessons from building production systems.",
  avatar_image_path: "projects_image.svg",
};

const publications = {
  data: [],
};

// Contact Page
const contactPageData = {
  contactSection: {
    title: "Let's Engineer Your Vision",
    profile_image_path: "contactMail.png",
    description:
      "Ready to transform your business operations? Whether you need to architect a new platform, optimize legacy systems, or define a digital transformation strategy, I offer the technical leadership to execute with precision. Open for consulting, architecture reviews, and high-impact engineering contracts.",
  },
  blogSection: {
    title: "Technical Insights",
    subtitle:
      "Sharing architectural patterns, system design strategies, and lessons from building high-scale production environments.",
    link: "https://medium.com/@shecktar",
    avatar_image_path: "blogs_image.svg",
  },
  addressSection: {
    title: "Location",
    subtitle: "Ikeja, Lagos, Nigeria (Open to Global Remote Work)",
    locality: "Ikeja",
    country: "Nigeria",
    region: "Lagos",
    postalCode: "",
    streetAddress: "Computer Village",
    avatar_image_path: "address_image.svg",
    location_map_link: "https://www.google.com/maps/search/Computer+Village,+Ikeja,+Lagos",
  },
  phoneSection: {
    title: "",
    subtitle: "",
  },
};

export {
  settings,
  seo,
  greeting,
  socialMediaLinks,
  skills,
  competitiveSites,
  degrees,
  certifications,
  experience,
  projectsHeader,
  publicationsHeader,
  publications,
  contactPageData,
};
