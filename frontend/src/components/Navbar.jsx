import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarDays,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  User,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import logo from "../assets/stethoscope_logo.png";
import Button from "./Button";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Appointment", to: "/appointment" },
  { label: "Contact", to: "/contact" },
];

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, isAuthenticated, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", isOpen);
    return () => document.body.classList.remove("menu-open");
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
    setIsDropdownOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const initials = useMemo(() => {
    if (!currentUser?.name) {
      return "P";
    }

    return currentUser.name
      .split(" ")
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("");
  }, [currentUser?.name]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm transition-all duration-300 ease-in-out hover:text-blue-600 hover:scale-105 ${
      isActive ? "font-semibold text-blue-600" : "text-gray-600"
    }`;

  const headerClass = scrolled
    ? "border-gray-200/60 bg-white/90 shadow-md backdrop-blur-lg"
    : "border-gray-200/50 bg-white/70 backdrop-blur-lg";

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${headerClass}`}
    >
      <nav className="max-w-7xl mx-auto px-4 flex min-h-[82px] items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 transition-transform duration-300 hover:scale-[1.02]">
          <img src={logo} alt="Clinic Logo" className="h-10 object-contain" />
          <div>
            <p className="text-lg font-semibold text-gray-900">CareNest Clinic</p>
            <p className="text-sm text-gray-500">Family Health and Wellness</p>
          </div>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <NavLink key={link.label} to={link.to} className={navLinkClass}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Button as={Link} to="/appointment" className="px-5 py-2">
            Book Appointment
          </Button>

          {!isAuthenticated ? (
            <>
              <Link to="/login" className="btn-secondary px-5 py-2">
                Login
              </Link>
              <Link to="/signup" className="btn-secondary px-5 py-2">
                Signup
              </Link>
            </>
          ) : (
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setIsDropdownOpen((value) => !value)}
                className="flex items-center gap-3 rounded-full border border-gray-200 bg-white/80 px-3 py-2 shadow-sm transition-all duration-300 hover:scale-[1.02] hover:border-blue-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                aria-haspopup="menu"
                aria-expanded={isDropdownOpen}
                aria-controls="user-menu"
                onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    setIsDropdownOpen(false);
                  }
                }}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-blue-600">
                  {initials}
                </span>
                <span className="text-left">
                  <span className="block text-sm font-semibold text-gray-900">{currentUser?.name}</span>
                  <span className="block text-xs text-gray-500">Patient</span>
                </span>
                <ChevronDown className={`h-4 w-4 transition-all duration-300 ${isDropdownOpen ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    id="user-menu"
                    role="menu"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="absolute right-0 mt-3 w-64 overflow-hidden rounded-2xl border border-gray-200/70 bg-white/95 shadow-lg backdrop-blur-lg"
                  >
                    <Link
                      to="/patient-dashboard#profile"
                      role="menuitem"
                      className="flex items-center gap-2 px-5 py-4 text-sm text-gray-900 transition-all duration-300 hover:bg-blue-50"
                    >
                      <User className="h-4 w-4 text-blue-600" />
                      My Profile
                    </Link>
                    <Link
                      to="/patient-dashboard#appointments"
                      role="menuitem"
                      className="flex items-center gap-2 px-5 py-4 text-sm text-gray-900 transition-all duration-300 hover:bg-blue-50"
                    >
                      <CalendarDays className="h-4 w-4 text-blue-600" />
                      Appointments
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      role="menuitem"
                      className="flex w-full items-center gap-2 px-5 py-4 text-left text-sm font-medium text-red-600 transition-all duration-300 hover:bg-red-50"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>

        <button
          type="button"
          className="inline-flex rounded-2xl border border-gray-200/70 bg-white/80 p-3 text-gray-900 shadow-sm transition-all duration-300 hover:scale-105 hover:border-blue-200 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 lg:hidden"
          onClick={() => setIsOpen((value) => !value)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          aria-controls="mobile-nav-menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <motion.div
        id="mobile-nav-menu"
        initial={false}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="overflow-hidden lg:hidden"
      >
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="rounded-3xl border border-white/70 bg-white/85 p-4 shadow-sm backdrop-blur-lg">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.label}
                  to={link.to}
                  className={({ isActive }) =>
                    `rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-300 ease-in-out ${
                      isActive ? "bg-blue-50 font-semibold text-blue-600" : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
                    }`
                  }
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </NavLink>
              ))}
            </div>

            <div className="mt-4 grid gap-3">
              <Button as={Link} to="/appointment" onClick={() => setIsOpen(false)}>
                Book Appointment
              </Button>

              {!isAuthenticated ? (
                <>
                  <Link to="/login" className="btn-secondary" onClick={() => setIsOpen(false)}>
                    Login
                  </Link>
                  <Link to="/signup" className="btn-secondary" onClick={() => setIsOpen(false)}>
                    Signup
                  </Link>
                </>
              ) : (
                <div className="rounded-3xl border border-gray-200/70 bg-sky-50/80 p-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-sm font-semibold text-blue-600 shadow-sm">
                      {initials}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{currentUser?.name}</p>
                      <p className="text-xs text-gray-500">{currentUser?.email}</p>
                    </div>
                  </div>
                  <div className="mt-4 grid gap-3">
                    <Link to="/patient-dashboard#profile" className="btn-secondary gap-2" onClick={() => setIsOpen(false)}>
                      <User className="h-4 w-4" />
                      My Profile
                    </Link>
                    <Link to="/patient-dashboard#appointments" className="btn-secondary gap-2" onClick={() => setIsOpen(false)}>
                      <LayoutDashboard className="h-4 w-4" />
                      Appointments
                    </Link>
                    <Button type="button" onClick={handleLogout} className="gap-2">
                      <LogOut className="h-4 w-4" />
                      Logout
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </header>
  );
}

export default Navbar;
