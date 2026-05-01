import { FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  const socialLinks = [
    {
      icon: FaEnvelope,
      href: 'https://mail.google.com/mail/?view=cm&fs=1&to=omkar2402chavan@gmail.com',
      label: 'Email',
      isExternal: true
    },
    {
      icon: FaLinkedin,
      href: 'https://www.linkedin.com/in/omkarchavan-/',
      label: 'LinkedIn',
      isExternal: true
    }
  ];

  return (
    <footer className="bg-gradient-to-b from-[#1A1A1A] to-[#0d0d0d] py-12 sm:py-16 overflow-hidden border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 md:mb-12">
          <h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4 tracking-tighter"
            style={{
              color: '#14F1D9',
              textShadow: '0 0 20px rgba(20, 241, 217, 0.3)',
            }}
          >
            LET'S CONNECT
          </h2>
          <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-6 text-gray-400 text-xs sm:text-sm uppercase tracking-widest font-bold">
            <span className="hover:text-accent transition-colors">Full Stack Development</span>
            <span className="text-accent/30 hidden sm:inline">•</span>
            <span className="hover:text-accent transition-colors">Java Spring Boot</span>
            <span className="text-accent/30 hidden sm:inline">•</span>
            <span className="hover:text-accent transition-colors">Workflow Automation</span>
            <span className="text-accent/30 hidden sm:inline">•</span>
            <span className="hover:text-accent transition-colors">Scalable Solutions</span>
          </div>
        </div>

        <div className="flex justify-center gap-4 sm:gap-6 mb-12">
          {socialLinks.map((social, index) => {
            const Icon = social.icon;
            return (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/5 hover:bg-accent p-4 rounded-2xl transition-all duration-500 transform hover:scale-110 border border-white/10 hover:border-accent hover:shadow-[0_0_20px_rgba(20,241,217,0.4)] group"
                aria-label={social.label}
              >
                <Icon className="text-white w-6 h-6 sm:w-7 sm:h-7 group-hover:text-black transition-colors" />
              </a>
            );
          })}
        </div>

        <div className="text-center text-gray-500 text-xs sm:text-sm border-t border-white/5 pt-10">
          <p className="font-medium">© 2026 <span className="text-white">Omkar Chavan</span>. All rights reserved.</p>
          <p className="mt-2 text-accent/60 font-medium tracking-widest uppercase">Full Stack Developer | Associate Project Lead</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
