
import { useState } from "react";
import { Link } from "react-scroll";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-blue-600 text-white shadow-md z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
        <h1 className="text-2xl font-bold cursor-pointer">Portfolio</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-10 text-lg font-semibold">
          {["Home", "About", "Skills", "Projects", "Contact"].map((item) => (
            <li key={item}>
              <Link
                to={item.toLowerCase()}
                smooth={true}
                duration={700}
                className="cursor-pointer hover:text-yellow-300"
              >
                {item}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <ul className="md:hidden flex flex-col items-center bg-blue-700 gap-6 py-6 text-lg font-semibold">
          {["Home", "About", "Skills", "Projects", "Contact"].map((item) => (
            <li key={item}>
              <Link
                to={item.toLowerCase()}
                smooth={true}
                duration={700}
                className="cursor-pointer hover:text-yellow-300"
                onClick={() => setOpen(false)}
              >
                {item}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;













// function Navbar() {
//     return (
//         <div className="w-full bg-blue-600 py-4 sti top-0 left-0 shadow-md z-50">
//             <nav className='bg-blue-600 p-4'>
//                 <ul className="flex justify-center gap-10 text-white font-semibold text-lg ">
//                     <li><Link to="/">Home</Link></li>
//                     <li><Link to="/about">About</Link></li>
//                     <li><Link to="/skills">Skills</Link></li>
//                     <li><Link to="/projects">Projects</Link></li>
//                     <li><Link to="/contact">Contact</Link></li>
//                 </ul>
//             </nav>
//         </div>
//     );
// };

// export default Navbar;