import RevealHeading from '../components/RevealHeading';
import { NavLink } from 'react-router-dom';
import LineSlideButton from '../components/LineSlideButton';
import ProjectMedia from '../components/ProjectMedia';


export const projects = [
  {
    kind: "personal",
    route: "queue-management-system",
    heading: "Queue Management System (QMS)",
    short_description: "A full-stack, mobile-first queue platform with role-based portals, QR code tracking, WhatsApp notifications, and UPI integration.",
    long_description: "Identified chaotic clinic waiting rooms and zero wait-time visibility as a real-world gap, then designed and built an end-to-end, mobile-first Queue Management System from scratch to live deployment. It replaces manual waiting-room guesswork with role-based dashboards, atomic token numbering, dynamic wait-time estimation, and a no-login live tracker accessible by QR code.",
    links: [
      { label: "Live Demo", url: "https://qms-alpha-two.vercel.app" },
      { label: "GitHub", url: "https://github.com/shivamgoswamihere/QMS" },
    ],
    sections: [
      {
        heading: "Tech Stack",
        items: [
          "Frontend -> Next.js 16, React 19, TypeScript, Tailwind CSS v4",
          "Backend -> Node.js, Express 5, TypeScript, REST APIs",
          "Database -> MongoDB Atlas (Mongoose)",
          "Integrations -> WhatsApp Cloud API, UPI Payments, QR Code Generation",
          "Testing & AI Workflow -> Playwright E2E, Claude, Antigravity, Vercel",
        ],
      },
      {
        heading: "Features",
        items: [
          "No-login live token tracker with real-time polling",
          "Atomic token numbering and dynamic wait-time estimation",
          "Local QR code generation for instant check-in & tracking",
          "WhatsApp notifications and UPI payment integration",
          "Continuous deployment on Vercel (dev → qa → main)",
        ],
      },
      {
        heading: "User Roles",
        items: [
          "Receptionist: Manage walk-ins, approve bookings, call next, and advance live queues",
          "Doctor: Distraction-free console showing active patient, visit context, and waiting tokens",
          "Admin: Onboard and manage clinics, doctors, and platform settings",
          "Patient: Book slots and track live turn status with zero app install required",
        ],
      },
    ],
    media: ProjectMedia.qms,
  },
  {
    kind: "personal",
    route: "real-estate-application",
    heading: "Real Estate Application",
    short_description: "A full-stack web application for real estate listings, built with React and Node.js.",
    long_description: "A full-stack real estate platform built using the MERN stack that allows users to list, browse, and manage property listings. It provides seamless property discovery with advanced search filters and integrated map views. The platform is role-based, catering to buyers, sellers (agents), and admins. It Helps users find properties quickly and effectively. Provides sellers a digital platform to reach buyers and manage listings without needing a third-party broker.",    
    sections: [
      { heading: "Tech Stack", items: ["Frontend -> React.js, React Router DOM, Tailwind CSS", "Backend -> Node.js, Express.js", "Database -> MongoDB", "Authentication -> JWT, bcrypt", "Other Tools -> Cloudinary (image uploads), Google Maps API / Mapbox, Axios"] },
    { heading: "Features", items: ["User Auth with JWT", "Create/Edit/Delete listings", "Search & filter properties", "Admin panel"] },
    { heading: "User Roles", items: ["Buyer : Can browse listings, search/filter properties, view property details, and contact sellers.","Seller: Can create, edit, and delete their own property listings, manage listing media (images/videos), and respond to inquiries.", "Admin: Has full control over the platform including managing users, moderating or removing listings, and handling reported content"] }
    ],
    media:ProjectMedia.realestate
  },
  {
    kind: "personal",
    route: "learning-management-system",
    heading: "Learning Management System",
    short_description: "A Learning management system with a modern UI, built using React.js and Tailwind CSS.",
    long_description: "A full-stack MERN learning platform where instructors publish courses, learners enroll and track their progress, and examinees take certification exams, with quizzes, assignments, video lessons and an admin panel.",
    sections: [
      { heading: "Tech Stack", items: ["Frontend -> React.js, React Router DOM, Tailwind CSS", "Backend -> Node.js, Express.js", "Database -> MongoDB", "Authentication -> JWT, bcrypt", "Other Tools -> Cloudinary (media uploads), Axios"] },
    { heading: "Features", items: ["User Auth with JWT", "Course Content Management", "Student Dashboard","Quizzes & Assignments","Video Uploads","Admin panel"] }, 
    { heading: "User Roles", items: ["Learner: Can enroll in, and track courses as well as attempt certification exams", "Examinee: Can attempt certification exams" , "Instructor: Can create/edit courses and upload content", "Admin: Has full control over all users and courses"] }
    ],
    media:ProjectMedia.lms
  },

];


const groups = [
  { kind: "personal", title: "Academic & personal projects" },
];

export const Projects = () => (
  <section className="p-10">
    <RevealHeading text="Projects" className="text-3xl font-semibold mb-6 m-auto" />
    {groups.map(group => (
      <div key={group.kind} className="mb-8">
        <h3 className="mb-3 bg-gradient-to-r from-purple-500 to-pink-600 bg-clip-text text-lg font-semibold text-transparent">{group.title}</h3>
        <div className="space-y-4">
          {projects.filter(proj => proj.kind === group.kind).map(proj => (
            <div key={proj.route} className="rounded-lg border border-white/20 p-4 transition-colors hover:border-white/40">
              <h4 className="font-bold text-xl mb-2">{proj.heading}</h4>
              <p className="mb-2 text-[#b6b7bb]">{proj.short_description}</p>
              <NavLink
                to={`/projects/${proj.route}`}
                className="inline-flex min-h-11 items-center"
                aria-label={`View details for ${proj.heading}`}
              >
                <LineSlideButton text="Details"/>
              </NavLink>
            </div>
          ))}
        </div>
      </div>
    ))}
  </section>
);
