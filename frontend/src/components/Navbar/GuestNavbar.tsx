import { NavLink } from "react-router-dom";

const GuestNavbar = () => {
  // Updated TailwindCSS styles without underline effect
  const baseStyles =
    "mx-2 px-4 py-2 rounded-lg transition-all duration-300 hover:bg-white/10";

  return (
    <nav className="h-[70px] flex justify-between items-center px-6 md:px-10 bg-gradient-to-b from-black/70 to-transparent absolute w-full top-0 left-0 z-50">
      {/* Logo */}
      <div className="flex items-center">
        {/* Logo icon */}
        <div className="relative mr-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <div className="w-6 h-6 relative">
            
              <div className="absolute left-1/2 top-1/2 transform -translate-x-1/3 -translate-y-1/2 w-0 h-0 border-t-4 border-b-4 border-l-6 border-transparent border-l-white"></div>
            </div>
          </div>
          {/* Subtle glow effect */}
          <div className="absolute inset-0 rounded-lg bg-blue-500 opacity-20 blur-sm"></div>
        </div>
        
        {/* Logo text */}
        <h1 className="text-2xl tracking-tight font-bold text-white">
          Fiction
        </h1>
      </div>

      {/* Nav Links - Hidden on mobile, visible on medium screens and up */}
      <div className="hidden md:flex space-x-1 font-semibold text-md">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `${baseStyles} ${isActive ? "text-white bg-white/20" : "text-gray-200"}`
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/movies"
          className={({ isActive }) =>
            `${baseStyles} ${isActive ? "text-white bg-white/20" : "text-gray-200"}`
          }
        >
          Movies
        </NavLink>
        <NavLink
          to="/games"
          className={({ isActive }) =>
            `${baseStyles} ${isActive ? "text-white bg-white/20" : "text-gray-200"}`
          }
        >
          Games
        </NavLink>
        <NavLink
          to="/anime"
          className={({ isActive }) =>
            `${baseStyles} ${isActive ? "text-white bg-white/20" : "text-gray-200"}`
          }
        >
          Anime
        </NavLink>
        <NavLink
          to="/tv-series"
          className={({ isActive }) =>
            `${baseStyles} ${isActive ? "text-white bg-white/20" : "text-gray-200"}`
          }
        >
          TV Series
        </NavLink>
      </div>

      {/* Login Button */}
      <div>
        <button className="bg-red-500 text-black border-none outline-none px-5 py-2 rounded-lg font-bold text-md focus:outline-none focus:ring-2 focus:ring-red-400 hover:bg-red-400 transition-all duration-300">
         🔐  Unlock Access
        </button>
      </div>

      {/* Mobile menu button (simplified) */}
    
    </nav>
  );
};

export default GuestNavbar;