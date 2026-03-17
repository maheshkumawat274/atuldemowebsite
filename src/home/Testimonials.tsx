import { motion } from "motion/react";
import { Play, Quote } from "lucide-react";

export default function Testimonials() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            What Our Clients Say
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative group aspect-[9/16] rounded-3xl overflow-hidden bg-zinc-900 border border-white/10"
            >
              <img 
                src={`https://picsum.photos/seed/testimonial${i}/450/800`} 
                alt="Testimonial Thumbnail" 
                className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-black/20">
                <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-6 cursor-pointer hover:scale-110 transition-transform">
                  <Play className="text-white fill-current ml-1" size={24} />
                </div>
                <Quote className="text-purple-500 mb-4" size={32} />
                <p className="text-white font-medium text-lg leading-relaxed mb-6">
                  "Netflect transformed our content strategy. The turnaround time is insane!"
                </p>
                <div className="mt-auto">
                  <p className="text-white font-bold">Client Name {i}</p>
                  <p className="text-purple-400 text-sm">Content Creator</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
