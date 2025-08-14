import { AiFillGithub, AiFillLinkedin } from "react-icons/ai";
import { DiNodejs, DiHtml5, DiCss3Full, DiJsBadge, DiPhp, DiMongodb, DiMysql, DiGithubBadge, DiReact, DiCodeigniter, DiBootstrap } from "react-icons/di";
import { RiUserCommunityFill } from "react-icons/ri";
import { TbUsersGroup } from "react-icons/tb";
import { GrProjects } from "react-icons/gr";
import { GiPlayerTime } from "react-icons/gi";
import project1 from "./images/market-research.png"
import project2 from "./images/crm.jpg"
import { MdOutlineEmail } from "react-icons/md";
import { BiDialpadAlt } from "react-icons/bi";

export const menu = [
    { name: "About" },
    { name: "Skills" },
    { name: "Experiences" },
    { name: "Projects" },
    { name: "Contact" },
];

export const socialHandles = [
    {
        name: "Github",
        icon: <AiFillGithub />,
        link: "https://github.com/saikat-ghorai",
    },
    {
        name: "LinkedIn",
        icon: <AiFillLinkedin />,
        link: "https://www.linkedin.com/in/saikat-ghorai-8a6a0916b/",
    },
];

export const skills = [
    {
        title: "Group 1",
        data: [
            {
                skill: "Node",
                level: "Intermediate",
                logo: <DiNodejs />,
            },
            {
                skill: "PHP",
                level: "Experienced",
                logo: <DiPhp />,
            },
            {
                skill: "React",
                level: "Experienced",
                logo: <DiReact />,
            },
        ]
    },
    {
        title: "Group 2",
        data: [
            {
                skill: "CodeIgniter",
                level: "Experienced",
                logo: <DiCodeigniter />,
            },
            {
                skill: "SQL",
                level: "Experienced",
                logo: <DiMysql />,
            },
            {
                skill: "MongoDB",
                level: "Experienced",
                logo: <DiMongodb />,
            },
            {
                skill: "Git",
                level: "Experienced",
                logo: <DiGithubBadge />,
            },
            {
                skill: "HTML",
                level: "Experienced",
                logo: <DiHtml5 />,
            },
            {
                skill: "CSS",
                level: "Experienced",
                logo: <DiCss3Full />,
            },
            {
                skill: "JavaScript",
                level: "Experienced",
                logo: <DiJsBadge />,
            },
        ]
    }
];

export const skillsTabData = [
    {
        title: "Technical Skills",
        data: [
            {
                skill: "Node",
                logo: <DiNodejs />,
            },
            {
                skill: "PHP",
                logo: <DiPhp />,
            },
            {
                skill: "React",
                logo: <DiReact />,
            },
            {
                skill: "CodeIgniter",
                logo: <DiCodeigniter />,
            },
            {
                skill: "SQL",
                logo: <DiMysql />,
            },
            {
                skill: "MongoDB",
                logo: <DiMongodb />,
            },
            {
                skill: "Git",
                logo: <DiGithubBadge />,
            },
            {
                skill: "HTML",
                logo: <DiHtml5 />,
            },
            {
                skill: "CSS",
                logo: <DiCss3Full />,
            },
            {
                skill: "JavaScript",
                logo: <DiJsBadge />,
            },
        ]
    },
    {
        title: "Professional Skills",
        data: [
            {
                skill: "Communication",
                logo: <RiUserCommunityFill />,
            },
            {
                skill: "Team Work",
                logo: <TbUsersGroup />,
            },
            {
                skill: "Project Management",
                logo: <GrProjects />,
            },
            {
                skill: "Time Management",
                logo: <GiPlayerTime />,
            },
        ]
    }
];

export const experiences = [
    {
        comapny: "SixSigma Softsolutions Pvt Ltd",
        designation: "PHP Developer",
        timeline: "Apr 2025 – Jun 2025",
        location: "Kolkata, WB, IN",
        responsibilities: "API Development, Containerization",
    },
    {
        comapny: "Corelynx Solutions Pvt. Ltd.",
        designation: "Senior Software Engineer",
        timeline: "Jul 2023 – Apr 2025",
        location: "Kolkata, WB, IN",
        responsibilities: "Backend Development, User Experience, Automation",
    },
    {
        comapny: "Frametrics Consulting Pvt. Ltd.",
        designation: "Senior Software Engineer",
        timeline: "Jul 2019 – Jun 2023",
        location: "Kolkata, WB, IN",
        responsibilities: "Full-stack Development, API Development, User Experience, Data Visualization",
    },
    {
        comapny: "Frametrics Consulting Pvt. Ltd.",
        designation: "Internship",
        timeline: "Jan 2019 – Jun 2019",
        location: "Kolkata, WB, IN",
        responsibilities: "Web Development, Business Logic Implementation",
    },
];

export const projects = [
  {
    title: "Trackbee",
    image: project1,
    category: "Web + App",
    description: `TrackBee is a one of a kind data solution, integrated market research and online survey solutions. It offer online survey solutions, including market research, digital solutions, customised data collection, data visualisation.`,
    demoLink: "https://www.trackbee.com/",
  },
  {
    title: "ConvergeHub",
    image: project2,
    category: "Web",
    description: `ConvergeHub is an enterprise-grade customer relationship management software that helps businesses build long-term relationships with their customers and prospects.`,
    demoLink: "https://www.convergehub.com/",
  },
]

export const contactInfo = [
  {
    name: "Email",
    value: "saikatcom3516@gmail.com",
    link: "mailto:saikatcom3516@gmail.com",
    btnIcon: <MdOutlineEmail />,
    text: "Message",
  },
  {
    name: "Phone",
    value: "+91 7699635153",
    link: "tel:+917699635153",
    btnIcon: <BiDialpadAlt />,
    text: "Dial",
  },
  {
    name: "LinkedIn",
    value: "Saikat Ghorai",
    link: "https://www.linkedin.com/in/saikat-ghorai-8a6a0916b/",
    btnIcon: <AiFillLinkedin />,
    text: "Connect",
  },
]