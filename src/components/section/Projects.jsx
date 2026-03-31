import RevealOnScroll from "../ReavealOnScroll";

export default function Projects() {
    return (
         <>
           <section id="projects" className="min-h-screen flex items-center justify-center py-8">
                 <RevealOnScroll>
                    <div className="max-w-5xl mx-auto px-4">
                        <h2 className="text-3xl font-bold mb-8 bg-linear-to-r from-blue-500 to-cyan-400 text-center bg-clip-text text-transparent">Featured Projects</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 
                            hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59, 130, 246, 0.2)] transition">
                                <h3 className="text-xl font-bold">Nextjs Ecommerce</h3>
                                <p className="text-gray-400 mb-4">Performant, Scalable ecommerce store built with Nextjs</p>
                                <div>
                                    {
                                    ["Nextjs", "Stripe", "Tailwindcss", "Zustand"].map((tech, key) => (
                                        <span key={key} className="bg-blue-500/10 text-blue-500 px-3 py-1 rounded-full text-sm hover:bg-blue-500/20
                                                    hover:shadow-[0_2px_8px_rgba(59, 130, 246, 0.2)] transition">
                                                        {tech}
                                        </span>
                                    ))
                                    }
                                </div>
                                <div className="flex justify-between items-center mt-3">
                                    <a href="https://my-nextjs-ecommerce-shop.vercel.app/" className="text-sm text-blue-400 hocer:text-blue-300 transition-colors">
                                        View Project 
                                    </a>
                                </div>
                            </div>
                            {/** Projetct 2 */}
                            <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 
                            hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59, 130, 246, 0.2)] transition">
                                <h3 className="text-xl font-bold">Ticketing System</h3>
                                <p className="text-gray-400 mb-4">High performant, user friendly ticket system application build with Nextjs with authentication using JWT</p>
                                <div>
                                    {
                                    ["Nexjs", "JWT", "Tailwindcss", "Neon", "Prisma ORM"].map((tech, key) => (
                                        <span key={key} className="bg-blue-500/10 text-blue-500 px-3 py-1 rounded-full text-sm hover:bg-blue-500/20
                                                    hover:shadow-[0_2px_8px_rgba(59, 130, 246, 0.2)] transition">
                                                        {tech}
                                        </span>
                                    ))
                                    }
                                </div>
                                <div className="flex justify-between items-center mt-3">
                                    <a href="https://ticketing-system-app-sz18.vercel.app/" className="text-sm text-blue-400 hocer:text-blue-300 transition-colors">
                                        View Project 
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                 </RevealOnScroll>
           </section>
         </>
    );
}