import { motion } from "motion/react";
import { Phone, MessageSquare, Calendar } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Decorative Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10">
        <div className="absolute top-0 left-0 w-full h-full bg-purple-600/10 blur-[150px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Connect Section */}
        <div className="bg-zinc-900 border border-white/10 rounded-[40px] p-8 md:p-16 text-center mb-24 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/20 blur-[100px] -mr-32 -mt-32" />
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
              Connect with our editing team
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
              Have questions? Our team is ready to guide you on workflow, strategy and your next video project.
            </p>
            
            <div className="flex flex-col items-center gap-6">
              <button className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-10 py-4 rounded-full text-lg font-bold transition-all shadow-xl shadow-purple-500/25 flex items-center gap-2">
                <MessageSquare size={20} />
                Contact our team
              </button>
              
              <div className="text-gray-300">
                <p className="text-sm uppercase tracking-widest mb-2 opacity-50">Or call & whatsapp us on</p>
                <a href="tel:+919355700614" className="text-2xl font-bold hover:text-purple-400 transition-colors flex items-center justify-center gap-2">
                  <Phone size={24} className="text-purple-500" />
                  +91 9355700614
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scale Section */}
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-extrabold text-white mb-8"
          >
            Ready to Scale Your Content?
          </motion.h2>
          <p className="text-xl text-gray-400 mb-10">Book a FREE Call With Our Team Below to Get Started!</p>
          
          {/* Calendly Placeholder */}
          <div className="max-w-4xl mx-auto bg-zinc-900 border border-white/10 rounded-3xl h-[600px] flex items-center justify-center">
            <div className="text-center p-8">
              <Calendar size={64} className="text-purple-500 mx-auto mb-6 opacity-20" />
              <p className="text-gray-500">Calendly Widget Integration Placeholder</p>
              <button className="mt-6 text-purple-400 font-bold hover:underline">Open Scheduler</button>
            </div>
          </div>
        </div>

        {/* Supercharge Section */}
        <div className="bg-gradient-to-br from-purple-900/40 to-indigo-900/40 border border-purple-500/20 rounded-[40px] p-8 md:p-20 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
              Ready to Supercharge your post-production?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed">
              Book a free video strategy call with our team. We’ll walk through your goals and help you decide if our service truly fits your business.
              <br /><br />
              <span className="text-white font-bold">Let professional editors handle your videos while you focus on growing your business.</span>
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto bg-white text-black hover:bg-gray-200 px-10 py-4 rounded-full text-lg font-bold transition-all">
                Start Now
              </button>
              <button className="w-full sm:w-auto bg-transparent border border-white/20 hover:bg-white/5 text-white px-10 py-4 rounded-full text-lg font-bold transition-all">
                Book a Free Call
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
