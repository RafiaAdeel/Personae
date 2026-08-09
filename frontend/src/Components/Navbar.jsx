
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.svg";

const Navbar = () => {
  const navigate = useNavigate();
  const userId = localStorage.getItem("user_id");
  const username = localStorage.getItem("username");

  const handleLogout = () => {
    localStorage.removeItem("user_id");
    localStorage.removeItem("username");
    localStorage.removeItem("email");
    navigate("/");
    window.location.reload();
  };

  // First letter of username for avatar
  const avatarLetter = username ? username.charAt(0).toUpperCase() : "U";

  return (
    <div className="navbar bg-base-100 shadow-md fixed top-0 z-50 px-4 h-20">

      {/* Left side: Mobile menu & Logo */}
      <div className="flex-none flex items-center">

        {/* Mobile Menu */}
        <div className="dropdown lg:hidden">
          <label tabIndex={0} className="btn btn-ghost">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </label>

          <ul tabIndex={0} className="dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52">
            <li><Link to="/" className="hover:text-black">Home</Link></li>
            <li><Link to="/AnalyzePage" className="hover:text-black">Analysis</Link></li>
            <li><Link to="/style-dna" className="hover:text-black">Unveil</Link></li>
            <li><Link to="/AIchat" className="hover:text-black">AI Chat</Link></li>
            <li><Link to="/Blogs" className="hover:text-black">Blogs</Link></li>

            {/* Mobile: show avatar or auth buttons */}
            {userId ? (
              <li className="mt-3 flex flex-col gap-2">
                <Link to="/profile" className="btn btn-outline btn-sm w-full">My Profile</Link>
                <button onClick={handleLogout} className="btn btn-sm w-full text-white" style={{ backgroundColor: "#7C736A" }}>
                  Logout
                </button>
              </li>
            ) : (
              <li className="mt-3 flex flex-col gap-2">
                <Link to="/auth" className="btn btn-outline btn-sm w-full">Sign In</Link>
                <Link to="/AnalyzePage" className="btn btn-sm w-full text-white hover:opacity-90" style={{ backgroundColor: "#7C736A" }}>
                  Get Started
                </Link>
              </li>
            )}
          </ul>
        </div>

        {/* Logo */}
        <div className="flex-1 flex justify-center lg:justify-start">
          <Link to="/" className="flex items-center mt-38">
            <img src={logo} alt="Personae Logo" className="h-73 w-auto object-contain" />
          </Link>
        </div>
      </div>

      {/* Center nav links */}
      <div className="flex-1 hidden lg:flex justify-center space-x-8">
        <Link to="/" className="font-medium hover:text-black">Home</Link>
        <Link to="/AnalyzePage" className="font-medium hover:text-black">Analysis</Link>
        <Link to="/style-dna" className="font-medium hover:text-black">Unveil</Link>
        <Link to="/AIchat" className="font-medium hover:text-black">AI Chat</Link>
        <Link to="/Blogs" className="font-medium hover:text-black">Blogs</Link>
      </div>

      {/* Right side */}
      <div className="flex-none hidden lg:flex gap-4 mr-8 items-center">
        {userId ? (
          <>
            {/* Get Started button still visible — goes to Analysis */}
            <Link
              to="/AnalyzePage"
              className="btn btn-sm py-5 px-7 hover:opacity-90 text-white"
              style={{ backgroundColor: "#7C736A" }}
            >
              Get Started
            </Link>

            {/* Avatar dropdown */}
            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="cursor-pointer flex items-center gap-2">
                {/* Avatar circle with first letter */}
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm shadow-md"
                  style={{ backgroundColor: "#C8A080" }}
                >
                  {avatarLetter}
                </div>
            
              </label>

              {/* Dropdown menu */}
              <ul tabIndex={0} className="dropdown-content mt-3 p-2 shadow-lg bg-base-100 rounded-xl w-48 border border-gray-100">
                <li className="px-3 py-2 border-b border-gray-100 mb-1">
          
                
                </li>
                <li>
                  <Link
                    to="/profile"
                    className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted/30 text-sm text-[#7C736A] hover:text-black transition-colors"
                  >
                    👤 My Profile
                  </Link>
                </li>
                
                <li className="mt-1 border-t border-gray-100 pt-1">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-red-50 text-sm text-red-500 hover:text-red-600 transition-colors"
                  >
                    🚪 Logout
                  </button>
                </li>
              </ul>
            </div>
          </>
        ) : (
          <>
            {/* Not logged in — show Sign In + Get Started */}
            <Link to="/auth" className="mt-2 text-base text-[#7C736A] hover:text-black">
              Sign In
            </Link>
            <Link
              to="/AnalyzePage"
              className="btn btn-sm py-5 px-7 hover:opacity-90 text-white"
              style={{ backgroundColor: "#7C736A" }}
            >
              Get Started
            </Link>
          </>
        )}
      </div>

    </div>
  );
};

export default Navbar;