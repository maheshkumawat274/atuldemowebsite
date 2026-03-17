import { motion } from "motion/react";

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Discovery Call",
      description: "Speak directly with our founder to discuss goals, scope, style, and timeline."
    },
    {
      number: "02",
      title: "What's next?",
      description: "Sign the agreement, receive the invoice, then share footage and assets."
    },
    {
      number: "03",
      title: "Actual work",
      description: "Our specialized editors start crafting your video based on your goals."
    },
    {
      number: "04",
      title: "Review Time",
      description: "Review the video, leave notes, and request revisions easily."
    },
    {
      number: "05",
      title: "That’s all!",
      description: "After delivery, we review results, collect feedback, and follow up later."
    }
  ];

  return (
    <section className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            Simple, you send us project details, <br />
            <span className="text-purple-500">and we will handle everything else.</span>
          </motion.h2>
          <p className="text-gray-400 text-lg">Average delivery: 24-48 hours</p>
        </div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-purple-500/0 via-purple-500/20 to-purple-500/0 -translate-y-1/2" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative group"
              >
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-zinc-900 border-2 border-purple-500/30 flex items-center justify-center text-2xl font-bold text-white bg-gradient-to-br from-purple-600 to-indigo-600 mb-6 group-hover:border-purple-500 group-hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-20 text-center">
          <button className="bg-white text-black hover:bg-gray-200 px-8 py-4 rounded-full text-lg font-bold transition-all">
            Get an estimates
          </button>
        </div>
      </div>
    </section>
  );
}
