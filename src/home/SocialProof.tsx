import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

export default function SocialProof() {
  const stats = [
    "1500+ Video Project",
    "150+ Million Videos Views",
    "10+ Million Subscriber Generated",
    "200+ Clients",
    "24-48 hour turnaround"
  ];

  return (
    <section className="py-20 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-6 md:gap-12 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-2 text-gray-300 font-medium"
            >
              <CheckCircle2 className="text-purple-500" size={20} />
              <span>{stat}</span>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h3 className="text-2xl font-bold text-white mb-8 text-center lg:text-left">
              Trusted by Content Creators
            </h3>
            <div className="flex flex-wrap justify-center lg:justify-start gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              {[1, 2, 3, 4].map((i) => (
                <img 
                  key={i}
                  src={`https://picsum.photos/seed/creator${i}/120/40`} 
                  alt="Creator Logo" 
                  className="h-8 object-contain"
                  referrerPolicy="no-referrer"
                />
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold text-white mb-8 text-center lg:text-left">
              Trusted by Brands
            </h3>
            <div className="flex flex-wrap justify-center lg:justify-start gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              {[5, 6, 7, 8].map((i) => (
                <img 
                  key={i}
                  src={`https://picsum.photos/seed/brand${i}/120/40`} 
                  alt="Brand Logo" 
                  className="h-8 object-contain"
                  referrerPolicy="no-referrer"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
