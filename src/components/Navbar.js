import { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('Home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = ['hero', 'about', 'experience', 'portfolio', 'skills', 'education', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });

      if (current) {
        const nameMap = {
          'hero': 'Home',
          'about': 'About',
          'experience': 'Experience',
          'portfolio': 'Projects',
          'skills': 'Skills',
          'education': 'Education',
          'contact': 'Contact'
        };
        setActiveSection(nameMap[current] || current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#portfolio' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (name) => {
    setActiveSection(name);
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#0d0d0d]/95 backdrop-blur-md shadow-lg py-2' : 'bg-transparent py-4'
        }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between">
          <a
            href="#hero"
            onClick={() => handleNavClick('Home')}
            className="text-xl sm:text-2xl font-heading font-bold text-white hover:text-accent transition-colors"
          >
            Omkar Chavan
          </a>

          <div className="hidden lg:flex items-center">
            <div className={`rounded-full px-2 py-1.5 flex items-center space-x-1 border transition-all duration-300 ${isScrolled ? 'bg-white/5 border-white/10' : 'bg-white/10 backdrop-blur-md border-white/20'
              }`}>
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => handleNavClick(link.name)}
                  className={`px-4 py-2 rounded-full transition-all duration-300 text-sm font-semibold font-heading ${activeSection === link.name
                    ? 'bg-accent text-black shadow-md shadow-accent/20'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                    }`}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div className="hidden lg:block">
            <a
              href="#contact"
              onClick={() => handleNavClick('Contact')}
              className="bg-accent hover:bg-white text-black px-6 py-2.5 rounded-full transition-all duration-300 uppercase font-bold text-sm cursor-pointer shadow-lg shadow-accent/10 font-heading"
            >
              Let's Talk
            </a>
          </div>

          <button
            className="lg:hidden text-2xl p-2 text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden mt-2 pb-4 animate-in fade-in zoom-in duration-300 transform-gpu">
            <div className="bg-[#111]/95 backdrop-blur-xl rounded-3xl p-6 space-y-3 border border-white/10 shadow-2xl">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => handleNavClick(link.name)}
                  className={`block px-5 py-3.5 rounded-2xl transition-all duration-300 font-heading font-semibold text-base ${activeSection === link.name
                    ? 'bg-accent text-black shadow-lg shadow-accent/20'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => handleNavClick('Contact')}
                className="block w-full bg-accent hover:bg-white text-black text-center px-6 py-4 rounded-2xl transition-all duration-300 uppercase font-bold mt-4 cursor-pointer shadow-lg shadow-accent/10 font-heading text-sm tracking-widest"
              >
                Let's Talk
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
