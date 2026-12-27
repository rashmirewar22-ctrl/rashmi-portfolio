// To add a GitHub button to a project, paste its repository URL into "github".
// While "github" is null, the button is simply not shown.
// Optional extras for bigger projects: "type", "role", "features", and
// "liveLabel" / "liveNote" to change the link text and add a note beside it.
export const projects = [
  {
    name: "Sharthy – SaaS ERP & POS Platform",
    icon: "Store",
    type: "Multi-tenant SaaS ERP & POS Platform",
    description:
      "A SaaS-based ERP and POS Progressive Web Application (PWA) designed for Indian retail shops to manage their daily business operations, inventory, staff, orders, billing, and analytics.",
    role: {
      title: "Frontend Developer at Serviwo",
      summary:
        "I contributed to building the frontend of Sharthy using React.js and TypeScript. I worked on multiple dashboard modules, management screens, forms, inventory interfaces, and analytics components.",
    },
    features: [
      "Landing Page",
      "Shop Dashboard",
      "Order Requests (Auto Parts)",
      "Staff Management",
      "Add Staff Form",
      "Staff Invitations",
      "Roles & Permissions",
      "Inventory Listing",
      "Add Item Form",
      "Revenue Analytics & Charts",
      "Inventory Analytics",
      "Top Customers",
      "Recent Transactions",
    ],
    tech: ["React.js", "TypeScript", "Tailwind CSS", "Progressive Web App (PWA)"],
    live: "https://autoparts.sharthy.com",
    liveLabel: "Visit Project",
    liveNote: "Login required to access the application",
    github: null,
  },
  {
    name: "TodoList / iTaskManager",
    icon: "ListChecks",
    description:
      "A task management application built with React.js that allows users to add, edit, delete, and manage their daily tasks. It uses React state and localStorage to maintain tasks in the browser.",
    tech: ["React.js", "JavaScript", "CSS", "LocalStorage"],
    live: "https://todolist-zeta-fawn.vercel.app",
    github: "https://github.com/rashmirewar22-ctrl/Todolist",
  },
  {
    name: "Orbit CRM",
    icon: "LayoutDashboard",
    description:
      "A CRM dashboard designed to organize and manage customer contacts, deals, and business activities through a clean and interactive interface.",
    tech: ["React.js", "JavaScript", "React Router", "Context API", "LocalStorage"],
    live: "https://orbit-crm-lake-one.vercel.app",
    github: null,
  },
  {
    name: "Momentum",
    icon: "Kanban",
    description:
      "A modern issue-tracking and project management application featuring task management, Kanban and list views, subtasks, comments, keyboard shortcuts, and an interactive dashboard.",
    tech: ["React.js", "JavaScript", "React Router", "Context API", "useReducer", "LocalStorage"],
    live: "https://momentum-d31l.vercel.app",
    github: null,
  },
];
