import { Link, NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBoxesStacked,
  faClipboardList,
  faMoon,
  faReceipt,
  faSun,
} from "@fortawesome/free-solid-svg-icons";
import { useTheme } from "../hooks/useTheme";
import { imageUrl } from "../lib/shop";

const LINKS = [
  { to: "/", label: "Today", icon: faClipboardList },
  { to: "/orders", label: "Orders", icon: faReceipt },
  { to: "/products", label: "Products", icon: faBoxesStacked },
];

const itemClass =
  "flex flex-1 flex-col items-center justify-center gap-1 rounded py-2 text-xs font-medium text-white/75 hover:text-white md:flex-none md:flex-row md:justify-start md:gap-3 md:px-3 md:text-[0.9375rem]";

// a sidebar on wide screens, a bar at the bottom on phones
const Sidebar = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="fixed inset-x-0 bottom-0 z-20 bg-brand-deep text-white md:sticky md:top-0 md:flex md:h-dvh md:flex-col md:p-4">
      <Link
        to="/"
        className="mb-6 hidden items-center gap-2.5 px-2 pt-1 text-xl md:flex"
      >
        <img src={imageUrl("favicon.svg")} alt="" className="h-8 w-8" />
        <span className="display">DashStack</span>
      </Link>
      <nav
        aria-label="Main"
        className="flex px-2 py-1 md:flex-1 md:flex-col md:gap-1 md:p-0"
      >
        {LINKS.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              `${itemClass} ${isActive ? "text-white! md:bg-white/12" : ""}`
            }
          >
            {({ isActive }) => (
              <>
                <FontAwesomeIcon
                  icon={icon}
                  className={`w-5! ${isActive ? "text-tape" : ""}`}
                />
                {label}
              </>
            )}
          </NavLink>
        ))}
        <button onClick={toggleTheme} className={`${itemClass} md:mt-auto`}>
          <FontAwesomeIcon icon={isDark ? faSun : faMoon} className="w-5!" />
          {isDark ? "Light mode" : "Dark mode"}
        </button>
      </nav>
    </div>
  );
};

export default Sidebar;
