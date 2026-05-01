import { motion } from 'framer-motion';
import { FaRegStar } from 'react-icons/fa';

const About = () => {
  const stats = [
    "MCA & BCA Graduate",
    "Java • Spring Boot • SQL",
    "WordPress • Odoo Expert"
  ];

  return (
    <section id="about" className="pb-8 sm:pb-12 md:pb-16 bg-[#1A1A1A] relative overflow-hidden">
      {/* Top Cover Design */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#0D0D0D] to-transparent opacity-50"></div>

      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 relative z-10">
        {/* Subtitle */}
        <div className="w-full text-center mb-4 sm:mb-6 md:mb-8 pt-4 sm:pt-6 md:pt-8">
          <p className="text-white uppercase tracking-[2px] sm:tracking-[3px] md:tracking-[4px] text-[10px] sm:text-xs md:text-sm inline-block border-b border-white/30 pb-2 px-2">
            STRATEGIC & IMPACT-DRIVEN
          </p>
        </div>

        {/* Heading */}
        <h2
          className="text-center text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-heading font-bold mb-6 sm:mb-8 md:mb-10 lg:mb-12 uppercase"
          style={{
            color: '#14F1D9',
            textShadow: '0 0 20px rgba(20, 241, 217, 0.3)'
          }}
        >
          ABOUT ME
        </h2>

        {/* Content */}
        <div className="max-w-4xl mx-auto mb-10 sm:mb-12 md:mb-16 px-4">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-gray-300 text-base sm:text-lg lg:text-xl leading-relaxed mb-6 text-center font-medium"
          >
            I am <span className="text-accent font-bold">Omkar Chavan</span>, a strategic Full Stack Developer & Project Lead dedicated to building scalable, revenue-generating digital products. With a strong foundation in Java and Spring Boot, I bridge the gap between technical execution and business impact.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="text-gray-400 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed text-center"
          >
            I specialize in launching WordPress and Odoo ecosystems, automating complex sales workflows, and delivering platforms that handle 100% of company revenue. My approach combines robust backend architecture with intuitive frontend design to drive real-world results.
          </motion.p>
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="w-full"
        >
          <div className="bg-accent px-4 sm:px-6 md:px-8 py-4 sm:py-5 md:py-6 shadow-lg shadow-accent/30">
            <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-around gap-2 sm:gap-4 md:gap-6">
              {stats.map((label, i) => (
                <div key={i} className="flex items-center gap-2 sm:gap-3">
                  <FaRegStar className="text-black text-sm sm:text-base flex-shrink-0" />
                  <span className="text-black font-bold text-xs sm:text-sm md:text-base whitespace-nowrap uppercase">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
