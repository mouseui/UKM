import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-[95%] md:w-[90%] rounded-2xl backdrop-blur-lg bg-white/70 dark:bg-white/10 shadow-2xl transition-all duration-300">
      <div className="px-4 py-3 flex justify-between items-center">
        {/* Logo + Nama Brand */}
        <div className="flex items-center space-x-3">
          <img
            src="/assets/images/logo4.png"
            alt="Logo"
            className="w-14 h-14 object-contain bg-white rounded-full shadow"
          />
          <span className="text-xl sm:text-2xl font-bold text-white hover hover:text-green-400 leading-tight">
            Traditional Snack
          </span>
        </div>

        {/* Menu Desktop */}
        <ul className="hidden md:flex space-x-8 text-gray-700 dark:text-gray-300 font-medium">
          {["home", "about", "products", "contact", ""].map((item) => (
            <li key={item}>
              <a
                href={`#${item}`}
                className="hover:text-green-400 transition-colors duration-300"
              >
                {item.charAt(0).toUpperCase() + item.slice(1).replace("-", " ")}
              </a>
            </li>
          ))}
        </ul>

        {/* Toggle Button Mobile */}
        <button
          className="md:hidden text-gray-700 dark:text-gray-300"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Menu */}
        <div
          className={`absolute top-full right-4 mt-2 rounded-xl shadow-xl backdrop-blur-lg bg-white/70 dark:bg-white/10 overflow-hidden transition-all duration-300 ease-in-out w-48 ${menuOpen ? "max-h-96 opacity-100 translate-y-0" : "max-h-0 opacity-0 -translate-y-5"
            }`}
        >
          <ul className="flex flex-col py-4 px-4 space-y-4 text-gray-300 font-medium">
            {["home", "about", "products", "contact"].map((item) => (
              <li key={item}>
                <a
                  href={`#${item}`}
                  onClick={toggleMenu}
                  className="hover:text-green-700 transition-colors duration-300"
                >
                  {item.charAt(0).toUpperCase() + item.slice(1).replace("-", " ")}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
