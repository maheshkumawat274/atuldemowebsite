import { motion } from "motion/react";
import { Play } from "lucide-react";
import { useState } from "react";

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("Long for video");

  const categories = ["Long for video", "Shorts for Video", "Podcast video"];

  return (
    <section className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-white mb-4"
            >
              Our Work Speaks for Itself
            </motion.h2>
            <p className="text-gray-400 text-lg">Check out some of our recent projects across different formats.</p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                  activeCategory === cat 
                    ? "bg-purple-600 text-white" 
                    : "bg-white/5 text-gray-400 hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <motion.div
              key={i}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="group relative aspect-video rounded-2xl overflow-hidden bg-zinc-900 border border-white/10"
            >
              <img 
                src={`https://picsum.photos/seed/work${i}/800/450`} 
                alt="Portfolio Item" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-60"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                <div className="w-16 h-16 rounded-full bg-purple-600 flex items-center justify-center shadow-xl shadow-purple-500/40">
                  <Play className="text-white fill-current ml-1" size={24} />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white font-bold text-lg">Project Title {i}</p>
                <p className="text-gray-400 text-sm">{activeCategory}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <button className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-10 py-4 rounded-full text-lg font-bold transition-all shadow-xl shadow-purple-500/20">
            View Full Portfolio
          </button>
        </div>
      </div>
    </section>
  );
}
