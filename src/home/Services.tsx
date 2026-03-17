import { motion } from "motion/react";
import { Youtube, Smartphone, Mic2, ArrowRight } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "YouTube Video Editing",
      description: "Turn your raw footage into engaging YouTube videos designed to increase watch time, boost audience retention, and grow your subscriber base.",
      icon: <Youtube className="text-red-500" size={32} />,
      gradient: "from-red-500/20 to-orange-500/20"
    },
    {
      title: "Reels & Shorts Video Editing",
      description: "High-impact editing for Instagram Reels, TikTok, and YouTube Shorts designed to maximize engagement, retention, and shareability.",
      icon: <Smartphone className="text-purple-500" size={32} />,
      gradient: "from-purple-500/20 to-pink-500/20"
    },
    {
      title: "Podcast Editing",
      description: "Professional podcast editing with clean audio, engaging visuals, and content repurposing to maximize your reach.",
      icon: <Mic2 className="text-blue-500" size={32} />,
      gradient: "from-blue-500/20 to-cyan-500/20"
    }
  ];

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
            Our Video Editing Services
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            We help creators and businesses produce engaging content that grows your Followers & Subscribers.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="relative group"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity`} />
              <div className="relative h-full p-8 rounded-3xl bg-zinc-900/50 border border-white/10 backdrop-blur-sm hover:border-purple-500/50 transition-colors">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-purple-500/20">
                  <div className="text-white">{service.icon}</div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <button className="inline-flex items-center gap-2 text-purple-400 font-bold text-lg hover:text-purple-300 transition-colors">
            Explore All Services
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
