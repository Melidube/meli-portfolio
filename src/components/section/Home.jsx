import RevealOnScroll from "../ReavealOnScroll";

export default function Home() {
    return (
          <>
            <section id="home" className="min-h-screen flex justify-center items-center relative">
                     <RevealOnScroll>
                            <div className="text-center z-10 px-4">
                                <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-linear-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent leading-right">Hie, I am Mmeli</h1>
                                <p className="text-gray-400 text-lg mb-8 max-w-lg mx-auto">
                                    I am a fullstack developer who believes that complex problems need simple solutions,I love buidling
                                    clean, performant and user friendly applications.
                                </p>
                                <div className="flex items-center justify-center space-x-4">
                                    <a href="#projects" className="bg-blue-500 text-white px-6 py-3 rounded font-medium 
                                    transition overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59, 130,246, 0.4)]">View Projects</a>
                                    <a href="#contact" className="border border-blue-500/50 text-blue-500 px-6 py-3 rounded font-medium 
                                    transition overflow-hidden hover:-translate-y-0.5 
                                    hover:shadow-[0_0_15px_rgba(59, 130,246, 0.2)] hover:bg-blue-500/10">get in touch</a>
                                </div>
                            </div>
                     </RevealOnScroll>
            </section>
          </>
    );
}