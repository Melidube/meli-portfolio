import RevealOnScroll from "../ReavealOnScroll";
import emailjs from "emailjs-com";
import { useState,} from "react";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    const handleSubmit = (e) => {
          e.preventDefault();

          emailjs.sendForm(import.meta.env.VITE_SERVICE_ID, 
            import.meta.env.VITE_TEMPLATE_Id,
             e.target, 
            import.meta.env.VITE_PUBLIC_KEY
          ).then(() => {
               alert(`Message semt!`);
               setFormData({name: "", email: "", message: ""});
          }).catch(() => {
              alert(`Oops something went wrong please try again`);
          });
    }

    return (
          <>
             <section id="contact" className="min-h-screen flex justify-center items-center py-20">
                  <RevealOnScroll>
                     <div className="px-4 w-150">
                        <h2 className="text-3xl font-bold text-center mb-8 bg-linear-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
                            Get in Touch
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="relative">
                                <input type="text" id="name" name="name"
                                 onChange={(e) => setFormData({...formData, name: e.target.value })} 
                                 value={formData.name} 
                                 placeholder="name..."
                                 className="w-full bg-white/5 border border-white/10 rounded transition px-4 py-2 text-white focus:outline-none focus:border-blue-500 focus:bg-blue-500/5" />
                            </div>
                            {/** email */}
                            <div className="relative">
                                <input type="email" id="email" name="email" 
                                  value={formData.email}
                                  onChange={(e) => setFormData({...formData, email: e.target.value})} 
                                  placeholder="email..."
                                className="w-full px-4 py-2 rounded bg-white/5 border border-white/10 text-white focus:outline-none focus:border-blue-500 focus:bg-blue-500/5 transition"/>     
                            </div>
                            {/** textarea */}
                            <div className="relative">
                                <textarea 
                                 name="message" 
                                 id="message"
                                 value={formData.message}
                                 rows={5}
                                 onChange={(e) => setFormData({...formData, message: e.target.value })} 
                                 className="w-full rounded bg-white/5 border 
                                border-white/10 px-4 py-2 text-white focus:outline-none 
                                focus:bg-blue-500 focus:border-blue-500/5 transition"
                                  placeholder="type...." 
                                />     
                            </div>
                            <button className="w-full rounded px-6 py-3 text-white 
                                  bg-blue-500 font-medium relative overflow-hidden transition hover:-translate-0.5 hover:shadow-[0px_0px_15px_rgba(59, 130, 246, 0.4)]">
                                 submit  
                            </button>
                        </form>
                     </div>
                  </RevealOnScroll>
             </section>
          </>
    )
}