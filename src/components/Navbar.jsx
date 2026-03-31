import { useEffect } from "react";

export default function Navbar({ menuOpen, setMenuOpen}) {
        useEffect(() => {
            document.body.style.overflow = menuOpen ? "hidden" : "";
        }, [menuOpen]);

    return (
          <>
             <nav className="top-0 w-full fixed z-40 bg-[rgba(10, 10,10, 0.8)] backdrop-blur-lg border-b border-white/10 shadow-lg">
               <div className="max-w-5xl mx-auto p-4">
                   <div className="flex justify-between items-center h-16">
                      <div>
                        <a href="#home" className="text-xl font-mono font-bold text-white">
                            clean<span  className="text-orange-500">C</span>odes
                        </a>
                      </div>

                        <div onClick={() => setMenuOpen((prev) => !prev )} className="w-7 h-5 relative cursor-pointer z-40 md:hidden">
                            &#9776;
                        </div>

                        <div className="hidden md:flex items-center space-x-8">
                            <a href="#" className="text-gray-300 hover:text-white transition-colors">home</a>
                            <a href="#about" className="text-gray-300 hover:text-white transition-colors">about</a>
                            <a href="#contact" className="text-gray-300 hover:text-white transition-colors">Contacts</a>
                            <a href="#projects" className="text-gray-300 hover:text-white transition-colors">Projects</a>
                        </div>
                   </div>
               </div> 
             </nav>
          </>
    );
}