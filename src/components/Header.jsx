import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import ThemeButton from "./ThemeButton";

const Header = ({ setIsSidebarOpen }) => {
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const query = new FormData(e.currentTarget).get("search").trim();
    navigate(query ? `/products?q=${encodeURIComponent(query)}` : "/products");
  };

  return (
    <header className="dashboard-header px-2 py-4 flex items-center gap-4 bg-alt transition-colors duration-150">
      <button
        className="flex justify-center items-end cursor-pointer md:hidden"
        onClick={() => setIsSidebarOpen((prev) => !prev)}
        aria-label="Toggle Sidebar"
      >
        <FontAwesomeIcon icon={faBars} />
      </button>
      <Link to="/" className="md:ml-12">
        <h1>
          <span className="text-primary">Dash</span>Stack
        </h1>
      </Link>
      <div className="grow flex items-center justify-around">
        <form
          role="search"
          onSubmit={handleSearch}
          className="w-40 sm:w-1/2 md:w-1/3"
        >
          <input
            type="search"
            name="search"
            id="search"
            placeholder="Search products"
            aria-label="Search products"
            className="px-4 py-2 bg-input rounded-full w-full focus:outline-2 focus:outline-primary"
          />
        </form>
        <ThemeButton />
      </div>
    </header>
  );
};
export default Header;
