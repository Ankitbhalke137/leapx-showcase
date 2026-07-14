import { Globe, Code2, Shield, Cpu, Layout } from "lucide-react";

const iconMap = { Globe, Code2, Shield, Cpu, Layout };

export const projects = [
  {
    icon: Globe,
    title: "product-catalogue",
    href: "https://github.com/LeapX-Pune/product-catalogue",
    description:
      "A modern product catalog application where users can browse, search, filter, add to cart, and checkout with validated forms. Focuses on UI interactions, state management, and drag-and-drop.",
    tags: ["JavaScript", "UI/UX", "State Mgmt"],
    gradient: "from-violet-600 to-indigo-600",
    glow: "rgba(124,58,237,0.4)",
  },
  {
    icon: Layout,
    title: "member-dashboard",
    href: "https://github.com/LeapX-Pune/member-dashboard",
    description:
      "A high-performance, responsive frontend application for club or gym members to manage memberships and track activity in real-time.",
    tags: ["JavaScript", "Dashboard", "Responsive"],
    gradient: "from-cyan-500 to-blue-600",
    glow: "rgba(6,182,212,0.4)",
  },
  {
    icon: Code2,
    title: "Weather-News-Aggregator",
    href: "https://github.com/LeapX-Pune/Weather-News-Aggregator-Dashboard",
    description:
      "A real-time data visualization hub aggregating regional weather conditions alongside live news feeds — all in a single glance.",
    tags: ["JavaScript", "Data Viz", "API"],
    gradient: "from-emerald-500 to-teal-600",
    glow: "rgba(16,185,129,0.4)",
  },
  {
    icon: Cpu,
    title: "Trello-Style Board",
    href: "https://github.com/LeapX-Pune/Trello-Style-Project-Management-Board",
    description:
      "A Kanban-style project management board for organizing tasks, tracking progress, and collaborating with team members effectively.",
    tags: ["JavaScript", "Kanban", "Collab"],
    gradient: "from-orange-500 to-pink-600",
    glow: "rgba(249,115,22,0.4)",
  },
];
