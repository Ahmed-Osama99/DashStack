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
  "flex flex-1 flex-col items-center justify-center gap-1 rounded py-2 text-xs font-medium text-white/75 hover:text-white lg:flex-none lg:flex-row lg:justify-start lg:gap-3 lg:px-3 lg:text-[0.9375rem]";

// a sidebar on wide screens, a bar at the bottom on phones
const Sidebar = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="fixed inset-x-0 bottom-0 z-20 bg-brand-deep text-white lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:p-4">
      <Link
        to="/"
        className="mb-6 hidden items-center gap-2.5 px-2 pt-1 text-xl lg:flex"
      >
        <img src={imageUrl("favicon.svg")} alt="" className="h-8 w-8" />
        <span className="display">DashStack</span>
      </Link>
      <nav
        aria-label="Main"
        className="flex px-2 py-1 lg:flex-1 lg:flex-col lg:gap-1 lg:p-0"
      >
        {LINKS.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              `${itemClass} ${isActive ? "text-white! lg:bg-white/12" : ""}`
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
        <button onClick={toggleTheme} className={`${itemClass} lg:mt-auto`}>
          <FontAwesomeIcon icon={isDark ? faSun : faMoon} className="w-5!" />
          {isDark ? "Light mode" : "Dark mode"}
        </button>
      </nav>
    </div>
  );
};

export default Sidebar;
