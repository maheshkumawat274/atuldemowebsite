import { motion } from "motion/react";
import { UserCheck, Zap, RotateCcw, Target, Music, Layout } from "lucide-react";

export default function WhyChooseUs() {
  const points = [
    {
      title: "Dedicated Video Editor",
      description: "Work with the same editor who understands your style.",
      icon: <UserCheck className="text-purple-400" />
    },
    {
      title: "Fast Turnaround",
      description: "Receive edited videos within 24-48 hours.",
      icon: <Zap className="text-yellow-400" />
    },
    {
      title: "Unlimited Revisions",
      description: "We refine your video until you’re completely satisfied.",
      icon: <RotateCcw className="text-blue-400" />
    },
    {
      title: "High Retention Editing",
      description: "Modern editing techniques that keep viewers watching.",
      icon: <Target className="text-red-400" />
    },
    {
      title: "Premium Assets",
      description: "Access to licensed music, sound effects, and stock footage.",
      icon: <Music className="text-emerald-400" />
    },
    {
      title: "Optimized for all Platforms",
      description: "Videos optimized for YouTube, Instagram, TikTok, and ads.",
      icon: <Layout className="text-orange-400" />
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
            Why Choose Netflect Team
          </motion.h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Because, our expert editors deliver high-quality videos with fast turnaround.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {points.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="p-8 rounded-3xl bg-zinc-900/30 border border-white/5 hover:border-purple-500/30 transition-all group relative overflow-hidden"
            >
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-gradient-to-br from-purple-600/10 to-transparent blur-2xl group-hover:bg-purple-600/20 transition-all" />
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-purple-500/20">
                <div className="text-white">{point.icon}</div>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{point.title}</h3>
              <p className="text-gray-400 leading-relaxed">
                {point.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
