import { motion } from "motion/react";
import { ArrowRight, Play } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/20 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider text-purple-400 uppercase bg-purple-400/10 rounded-full border border-purple-400/20">
            Professional Video Editing
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            Scale Your Content with <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-500">
              Professional Video Editing
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-400 mb-10 leading-relaxed">
            Stop wasting hours editing videos. Our expert editors turn your raw footage into high-quality YouTube videos, reels, ads, and podcasts with fast turnaround.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <button className="group w-full sm:w-auto bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-8 py-4 rounded-full text-lg font-bold transition-all shadow-xl shadow-purple-500/25 flex items-center justify-center gap-2">
            Start Your Project
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </button>
          <button className="w-full sm:w-auto bg-white/5 hover:bg-white/10 text-white px-8 py-4 rounded-full text-lg font-bold border border-white/10 transition-all backdrop-blur-sm flex items-center justify-center gap-2">
            <Play size={20} className="fill-current" />
            View Our Work
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative max-w-5xl mx-auto"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl blur opacity-20" />
          <div className="relative bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden aspect-video shadow-2xl">
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 group cursor-pointer">
              <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 group-hover:scale-110 transition-transform">
                <Play className="text-white fill-current ml-1" size={32} />
              </div>
            </div>
            <img 
              src="https://picsum.photos/seed/editing/1200/675" 
              alt="Video Editing Dashboard" 
              className="w-full h-full object-cover opacity-60"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>

        <div className="mt-24">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Professional Video Editing for Creators & Businesses
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-400">
            Scale your content faster with a dedicated video editing team. Fast turnaround with quality video editing. Let professional editors handle your videos while you focus on growing your business.
          </p>
        </div>
      </div>
    </section>
  );
}
