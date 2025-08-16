"use client";

import {
  FaGamepad,
  FaCoffee,
  FaUsers,
  FaIdCard,
  FaShoppingCart,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState, useRef } from "react";
import "nprogress/nprogress.css";

const menuItems = [
  { href: "/bargames", icon: <FaGamepad size={24} />, label: "Bar Games" },
  { href: "/cafeitems", icon: <FaCoffee size={24} />, label: "Cafe Items" },
  { href: "/customers", icon: <FaUsers size={24} />, label: "Customers" },
  { href: "/memberships", icon: <FaIdCard size={24} />, label: "Memberships" },
  { href: "/orders", icon: <FaShoppingCart size={24} />, label: "Orders" },
];

export default function Sidebar() {
  const router = useRouter();
  const [sidebarExpanded, setSidebarExpanded] = useState(false);
  const hoverTimeout = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    if (hoverTimeout.current) {
      clearTimeout(hoverTimeout.current);
      hoverTimeout.current = null;
    }
    setSidebarExpanded(true);
  };

  const handleMouseLeave = () => {
    hoverTimeout.current = setTimeout(() => {
      setSidebarExpanded(false);
    }, 200);
  };

  

  return (
    <motion.nav
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      animate={{ maxWidth: sidebarExpanded ? 240 : 64 }}
      transition={{ type: "spring", stiffness: 350, damping: 30 }}
      className="bg-gray-100 shadow-md overflow-hidden"
      style={{
        minWidth: 64,
        maxWidth: sidebarExpanded ? 240 : 64,
        willChange: "max-width",
      }}
    >
      <ul className="flex flex-col space-y-6 p-2">
        {menuItems.map(({ href, icon, label }) => (
          <li key={href}>
            <motion.div
              role="link"
              tabIndex={0}
              onClick={() => router.push(href)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  router.push(href);
                }
              }}
              className="flex items-center cursor-pointer rounded-md p-2 text-gray-700 hover:bg-white hover:text-blue-600 select-none"
              initial={false}
              animate={sidebarExpanded ? "expanded" : "collapsed"}
              variants={{
                collapsed: { justifyContent: "center" },
                expanded: { justifyContent: "flex-start" },
              }}
              style={{ willChange: "justify-content" }}
            >
              <span
                className="flex-shrink-0"
                style={{
                  width: 24,
                  height: 24,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {icon}
              </span>
              <motion.span
                className="ml-4 text-sm font-medium whitespace-nowrap"
                initial={false}
                variants={{
                  collapsed: {
                    opacity: 0,
                    x: -20,
                    pointerEvents: "none",
                    width: 0,
                  },
                  expanded: {
                    opacity: 1,
                    x: 0,
                    pointerEvents: "auto",
                    width: "auto",
                  },
                }}
                style={{ willChange: "opacity, width" }}
              >
                {label}
              </motion.span>
            </motion.div>
          </li>
        ))}
      </ul>
    </motion.nav>
  );
}
