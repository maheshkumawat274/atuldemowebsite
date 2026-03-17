import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";

export default function FAQ() {
  const faqs = [
    {
      q: "How is Netflect different from other video editing companies?",
      a: "Netflect focus on high-retention editing and dedicated editor partnerships, ensuring consistency and growth for your brand."
    },
    {
      q: "What type of video content do you produce?",
      a: "We specialize in YouTube videos, Reels, TikToks, Shorts, Podcasts, and high-converting video ads."
    },
    {
      q: "Where are you located?",
      a: "We are based in Noida, India, but we serve clients globally with a 24/7 workflow."
    },
    {
      q: "Do you offer subscription?",
      a: "Yes, we offer flexible subscription plans tailored to your content volume and needs."
    },
    {
      q: "What is your post-production process like?",
      a: "Our process is simple: Discovery -> Agreement -> Editing -> Review -> Delivery. All within 24-48 hours."
    },
    {
      q: "What is your specialty?",
      a: "Our specialty is high-retention editing that keeps viewers engaged from start to finish."
    },
    {
      q: "Who do you work with?",
      a: "We work with individual content creators, influencers, startups, and established brands."
    },
    {
      q: "What briefing materials should I provide?",
      a: "Raw footage, brand guidelines, reference videos, and a brief outline of your goals."
    },
    {
      q: "What makes your editing agency the right fit for businesses?",
      a: "We understand business goals—ROI, engagement, and brand authority—not just pretty visuals."
    },
    {
      q: "Why choose Netflect as your video editing agency?",
      a: "Because we combine professional quality, speed, and a dedicated team that cares about your growth."
    }
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-zinc-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            Frequently Asked Questions
          </motion.h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="border border-white/10 rounded-2xl overflow-hidden bg-zinc-900/50"
            >
              <button
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
              >
                <span className="text-lg font-bold text-white pr-8">{faq.q}</span>
                <div className="flex-shrink-0 text-purple-500">
                  {activeIndex === index ? <Minus size={24} /> : <Plus size={24} />}
                </div>
              </button>
              
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-8 pb-6 text-gray-400 leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
