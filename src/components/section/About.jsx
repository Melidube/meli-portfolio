import RevealOnScroll from "../ReavealOnScroll";

export default function About() {
    const frontendSkills = ["React", "Html", "Css", "Javascript"];
    const backendSkills = ["PHP", "Laravel", "NextJs", "PostGrel", "MySql", "Nodejs"];

    return (
         <>
            <section id="about" className="min-h-screen flex items-center justify-center py-10">
                 <RevealOnScroll>
                        <div className="max-w-3xl mx-auto px-4">
                            <h2 className="text-3xl font-bold mb-8 bg-linear-to-r from-blue-500 to-cyan-400 text-center bg-clip-text text-transparent">
                                About Me
                            </h2>
                            <div className="rounded-xl p-8 border-white/10 border hover:-translate-y-1 transition-all">
                                <p className="text-gray-300 mb-6">
                                    Passionate developer with many years of experience in building user friendly applications.
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                                        <h3 className="text-3xl font-bold mb-4">
                                            Frontend
                                        </h3>
                                        <div className="flex flex-wrap gap-2">
                                            {
                                                frontendSkills.map((tech, key) => (
                                                    <span key={key} className="bg-blue-500/10 text-blue-500 px-3 py-1 rounded-full text-sm hover:bg-blue-500/20
                                                    hover:shadow-[0_2px_8px_rgba(59, 130, 246, 0.2)] transition">
                                                        {tech}
                                                    </span>
                                                ))
                                            }
                                        </div>
                                        </div>
                                        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                                        <h3 className="text-3xl font-bold mb-4">
                                            Backend
                                        </h3>
                                        <div className="flex flex-wrap gap-2">
                                            {
                                                backendSkills.map((tech, key) => (
                                                    <span key={key} className="bg-blue-500/10 text-blue-500 px-3 py-1 rounded-full text-sm hover:bg-blue-500/20
                                                    hover:shadow-[0_2px_8px_rgba(59, 130, 246, 0.2)] transition">
                                                        {tech}
                                                    </span>
                                                ))
                                            }
                                        </div>
                                        </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                                <div className="p-6 rounded-xl border-white hover:-translate-y-1 transition-all">
                                        <h3 className="text-xl font-bold mb-4">Educaton</h3>
                                        <ul className="list-disc list-inside text-gray-300 space-y-2">
                                            <li><strong>College Certificate</strong>University of Africa</li>
                                            <li>Relavant Coursework: Webdevelopment,&nbsp;CompTIA A+</li>
                                        </ul>
                                </div>
                                <div className="p-6 rounded-xl border-white hover:-translate-y-1 transition-all">
                                        <h3 className="text-xl font-bold mb-4">Work Expeience</h3>
                                        <div className="text-gray-300 space-y-4">
                                            <div>
                                                <h4 className="font-semibold">Self Employed (2023 - present)</h4>
                                                <ul className="list-disc list-inside text-gray-300">
                                                    <li><p>Developed and mantained an ecommerce store for my business and </p></li>
                                                    <li><p>Built a framework similar to the laravel from scratch using vanilla PHP</p></li>
                                                    <li><p>Built a ticketing system application that authentication using Nextjs, Prisma ORM,Neon and authentication using JWT.</p></li>
                                                </ul>         
                                            </div>
                                        </div>
                                </div>

                            </div>
                        </div>
                 </RevealOnScroll>
            </section>
         </>
    )
}