import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="hero" className="min-h-[70vh] sm:min-h-[75vh] md:min-h-[80vh] relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[#1a1a1a]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(20,241,217,0.25),transparent_50%)]"></div>

      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(20,241,217,0.1) 1px, transparent 1px), 
                           linear-gradient(90deg, rgba(20,241,217,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}></div>
      </div>

      {/* Main Container */}
      <div className="relative z-10 min-h-[70vh] sm:min-h-[75vh] md:min-h-[80vh] w-full flex flex-col items-center justify-center px-4 sm:px-6 md:px-8 pt-32 sm:pt-40 pb-12">

        {/* Content Container */}
        <div className="w-full max-w-5xl mx-auto text-center">

          {/* Main Title Block */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6 md:mb-8"
          >
            {/* FULL STACK DEVELOPER as main headline */}
            <div className="relative inline-block">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-heading font-bold tracking-tight">
                <span className="text-white">FULL STACK</span>
              </h1>
              <h1
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-heading font-bold tracking-tight mt-1 sm:mt-2"
                style={{
                  background: 'linear-gradient(135deg, #14F1D9 0%, #00D9FF 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  filter: 'drop-shadow(0 0 30px rgba(20, 241, 217, 0.4))'
                }}
              >
                DEVELOPER
              </h1>
            </div>
          </motion.div>

          {/* Name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mb-4 md:mb-6 px-4"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white leading-tight">
              Hi, I'm <span className="text-accent underline decoration-accent/30 underline-offset-8">Omkar Chavan</span>
            </h2>
            <p className="text-accent/80 text-sm sm:text-base md:text-lg font-bold mt-4 uppercase tracking-[0.2em]">Associate Project Lead</p>
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto mb-8 md:mb-10 leading-relaxed px-4"
          >
            Associate Project Lead & Full Stack Developer | Java • Spring Boot • SQL. I build revenue-driven, scalable web solutions that automate workflows and drive business growth.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-12 md:mb-16"
          >
            <a
              href="#portfolio"
              className="w-full sm:w-auto px-8 py-3.5 bg-accent text-black rounded-full font-semibold hover:bg-accent-dark transition-all duration-300 transform hover:scale-105 shadow-lg shadow-accent/30 text-sm sm:text-base"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="w-full sm:w-auto px-8 py-3.5 border-2 border-accent text-accent rounded-full font-semibold hover:bg-accent hover:text-black transition-all duration-300 transform hover:scale-105 text-sm sm:text-base"
            >
              Contact Me
            </a>
          </motion.div>

          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-12 md:gap-16 items-center border-t border-white/10 pt-10"
          >
            {/* Leads */}
            <div className="text-center">
              <span className="text-3xl sm:text-4xl font-heading font-bold text-accent block">5k+</span>
              <p className="text-white text-xs sm:text-sm font-medium mt-1">Monthly Leads</p>
            </div>

            {/* Visitors */}
            <div className="text-center">
              <span className="text-3xl sm:text-4xl font-heading font-bold text-accent block">100+</span>
              <p className="text-white text-xs sm:text-sm font-medium mt-1">Daily Visitors</p>
            </div>

            {/* Revenue */}
            <div className="text-center">
              <span className="text-3xl sm:text-4xl font-heading font-bold text-accent block">100%</span>
              <p className="text-white text-xs sm:text-sm font-medium mt-1">Revenue Handled</p>
            </div>

            {/* Products */}
            <div className="text-center">
              <span className="text-3xl sm:text-4xl font-heading font-bold text-accent block">200+</span>
              <p className="text-white text-xs sm:text-sm font-medium mt-1">Products Managed</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-4 sm:left-10 w-20 sm:w-32 h-20 sm:h-32 border border-accent/10 rounded-full"></div>
      <div className="absolute bottom-1/4 right-4 sm:right-10 w-16 sm:w-24 h-16 sm:h-24 border border-accent/10 rounded-full"></div>
      <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-accent/30 rounded-full"></div>
      <div className="absolute bottom-1/3 left-1/4 w-3 h-3 bg-accent/20 rounded-full"></div>
    </section>
  );
};

export default Hero;
