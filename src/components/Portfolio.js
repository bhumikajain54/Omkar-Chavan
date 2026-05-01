import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { FaChevronLeft, FaChevronRight, FaTimes, FaExternalLinkAlt } from 'react-icons/fa';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const projects = [
    {
      id: 1,
      title: 'Business Website for a Brand',
      category: 'WordPress',
      description: 'A comprehensive WordPress-based professional website for a prominent brand. Involved end-to-end development, from brand identity design to marketing materials.',
      image: '/projects/marketing/eat-better.png',
      gallery: [
        '/projects/marketing/eat-better.png',
        '/projects/marketing/rui-rohu.png',
        '/projects/marketing/sushi-promo.png'
      ],
      tags: ['WordPress', 'Branding', 'Lead Gen'],
      details: [
        'WordPress CMS Implementation',
        'Brand Identity Design',
        'Product Packaging & Design',
        'Lead Generation Optimization'
      ],
      liveUrl: null
    },
    {
      id: 2,
      title: 'Online Book Shop',
      category: 'Full Stack',
      description: 'A feature-rich online bookstore built with modern web technologies. Includes user authentication, category-based browsing, and a seamless shopping cart experience.',
      image: '/projects/Online book shop/Home.jpeg',
      gallery: [
        '/projects/Online book shop/Home.jpeg',
        '/projects/Online book shop/Category.jpeg',
        '/projects/Online book shop/carts.jpeg',
        '/projects/Online book shop/login.jpeg',
        '/projects/Online book shop/Register.jpeg'
      ],
      tags: ['React', 'Node.js', 'MongoDB'],
      details: [
        'Secure User Authentication & Registration',
        'Dynamic Category-wise Book Filtering',
        'Real-time Shopping Cart Management',
        'Mobile-Responsive UI with Smooth Transitions'
      ],
      liveUrl: null
    },
    {
      id: 3,
      title: 'Agricultural E-Commerce Platform',
      category: 'Full Stack',
      description: 'A robust e-commerce solution built with Java and Spring Boot. Managed a catalog of over 200+ products with full CRUD functionality.',
      image: '/projects/Agriculture/Dashboard page .jpeg',
      gallery: [
        '/projects/Agriculture/Dashboard page .jpeg',
        '/projects/Agriculture/Category page.jpeg',
        '/projects/Agriculture/Product page.jpeg',
        '/projects/Agriculture/Footer page .jpeg'
      ],
      tags: ['Java', 'Spring Boot', 'SQL'],
      details: [
        'Backend developed with Java & Spring Boot',
        'Relational Database Management (MySQL/SQL)',
        'Inventory & Order Tracking System',
        'Scalable Architecture handling heavy traffic'
      ],
      liveUrl: null
    },
    {
      id: 4,
      title: 'Seafood Branding & Social Media',
      category: 'Graphics Design',
      description: 'A comprehensive branding and social media campaign for a premium seafood line. This project showcases individual packaging designs for Fish Fingers, Fish Chops, and Fish Sausages, featuring 3D mockups and a cohesive visual identity.',
      image: '/projects/seafood/fish-finger.png',
      gallery: [
        '/projects/seafood/fish-finger.png',
        '/projects/seafood/fish-chop.png',
        '/projects/seafood/fish-sausage.png'
      ],
      tags: ['Packaging', 'Branding', 'Social Media', '3D Mockup'],
      details: [
        'Premium 3D Packaging Mockups via Pacdora',
        'Custom Pouch & Box Layout Designs',
        'Material, Texture & Material Simulation',
        'Luxury Gourmet Brand Identity Integration',
        'Integrated Social Media Marketing Campaign'
      ],
      liveUrl: 'https://www.pacdora.com/share?filter_url=psfdhm4vk2'
    },
    {
      id: 5,
      title: 'Brand Identity - LawCrust',
      category: 'Graphics Design',
      description: 'Complete branding package including logo design, color palette, and corporate stationery for a legal consulting firm.',
      image: '/projects/marketing/rohu-promo.png',
      gallery: [
        '/projects/marketing/rohu-promo.png',
        '/projects/marketing/eat-better.png',
        '/projects/marketing/rui-rohu.png'
      ],
      tags: ['Logo Design', 'Branding', 'Illustrator'],
      details: [
        'Custom Logo Illustration',
        'Typography Selection',
        'Brand Guidelines Creation',
        'Marketing Collateral Design'
      ],
      liveUrl: null
    },
    {
      id: 6,
      title: 'Zooroth Platform',
      category: 'Full Stack',
      description: 'A robust multi-user platform designed for seamless interaction. Features distinct user roles and a modern, intuitive interface.',
      image: '/projects/zooroth/home .jpeg',
      gallery: [
        '/projects/zooroth/home .jpeg',
        '/projects/zooroth/login.jpeg',
        '/projects/zooroth/user type .jpeg'
      ],
      tags: ['React', 'System Design', 'User Roles'],
      details: [
        'Advanced Multi-Role Authentication',
        'Customized User Dashboards',
        'Scalable Architecture and Secure Data Handling',
        'Modern, Responsive UI/UX Design'
      ],
      liveUrl: null
    },

  ];

  const categories = ['All', 'Full Stack', 'Web Development', 'WordPress', 'UI/UX Design', 'Graphics Design'];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  const openProject = (project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
  };

  const nextImage = (e) => {
    e.stopPropagation();
    if (selectedProject?.gallery) {
      setCurrentImageIndex((prev) => (prev + 1) % selectedProject.gallery.length);
    }
  };

  const prevImage = (e) => {
    e.stopPropagation();
    if (selectedProject?.gallery) {
      setCurrentImageIndex((prev) => (prev - 1 + selectedProject.gallery.length) % selectedProject.gallery.length);
    }
  };

  return (
    <section id="portfolio" className="py-12 sm:py-16 md:py-20 bg-[#1A1A1A] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold mb-4">
            <span className="text-white">SELECTED</span>
            <span className="text-accent"> WORKS</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base md:text-lg tracking-widest uppercase">My Project Showcase</p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-x-2 gap-y-3 mb-12 sm:mb-16"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full font-bold transition-all duration-300 text-[10px] sm:text-xs uppercase tracking-widest ${activeFilter === category
                ? 'bg-accent text-black shadow-lg shadow-accent/30 scale-105'
                : 'bg-white/5 text-gray-500 border border-white/10 hover:border-accent/40 hover:text-white'
                }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-3xl bg-[#111] border border-white/5 hover:border-accent/20 transition-all duration-500 hover:shadow-2xl hover:shadow-accent/5 h-full flex flex-col">
                {/* Project Image Container */}
                <div className="relative h-60 sm:h-72 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <button
                      onClick={() => openProject(project)}
                      className="bg-accent hover:bg-white text-black font-bold px-8 py-3 rounded-full uppercase text-xs tracking-widest transition-all duration-300 transform scale-90 group-hover:scale-100 shadow-xl shadow-accent/20 flex items-center gap-2"
                    >
                      View Project
                    </button>
                  </div>
                  <div className="absolute top-4 right-4 bg-accent/90 text-black text-[10px] font-bold px-3 py-1 rounded-lg uppercase tracking-wider shadow-lg">
                    {project.category}
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-7 sm:p-8 flex-grow flex flex-col">
                  <h3 className="text-xl font-heading font-bold text-white mb-3 group-hover:text-accent transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-6 leading-relaxed flex-grow">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[9px] font-bold text-accent/80 border border-accent/20 bg-accent/5 px-2.5 py-1.5 rounded-lg uppercase tracking-wider">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal with Gallery */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/95 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative max-w-6xl w-full bg-[#111] rounded-[2rem] overflow-hidden shadow-2xl border border-white/10 z-10 flex flex-col lg:flex-row max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                className="absolute top-6 right-6 z-50 bg-black/50 hover:bg-accent text-white hover:text-black p-3 rounded-2xl transition-all duration-300"
                onClick={() => setSelectedProject(null)}
              >
                <FaTimes className="w-5 h-5" />
              </button>

              {/* Gallery Section */}
              <div className="lg:w-3/5 relative bg-[#0d0d0d] flex items-center justify-center h-[40vh] sm:h-[50vh] lg:h-auto overflow-hidden border-b lg:border-b-0 lg:border-r border-white/5">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImageIndex}
                    src={selectedProject.gallery ? selectedProject.gallery[currentImageIndex] : selectedProject.image}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full object-cover lg:object-contain"
                  />
                </AnimatePresence>

                {/* Gallery Navigation */}
                {selectedProject.gallery?.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-accent text-white hover:text-black p-3 rounded-full transition-all duration-300"
                    >
                      <FaChevronLeft />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-accent text-white hover:text-black p-3 rounded-full transition-all duration-300"
                    >
                      <FaChevronRight />
                    </button>

                    {/* Dots Indicator */}
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
                      {selectedProject.gallery.map((_, i) => (
                        <div
                          key={i}
                          className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${i === currentImageIndex ? 'bg-accent w-4' : 'bg-white/30'
                            }`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Project Info Section */}
              <div className="lg:w-2/5 p-8 sm:p-10 lg:p-12 overflow-y-auto">
                <span className="text-accent font-bold uppercase tracking-[4px] text-[10px] mb-4 block">{selectedProject.category}</span>
                <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-6 leading-tight">{selectedProject.title}</h2>
                <p className="text-gray-400 mb-10 leading-relaxed text-sm sm:text-base border-l-2 border-accent/20 pl-6">{selectedProject.description}</p>

                <h4 className="text-white font-bold mb-5 flex items-center text-sm uppercase tracking-widest">
                  <span className="w-8 h-px bg-accent mr-3"></span>
                  Key Highlights
                </h4>
                <ul className="space-y-4 mb-10">
                  {selectedProject.details.map((detail, i) => (
                    <li key={i} className="text-gray-400 text-xs sm:text-sm flex items-start gap-3">
                      <span className="text-accent mt-1 text-[10px]">■</span>
                      {detail}
                    </li>
                  ))}
                </ul>

                {selectedProject.liveUrl && (
                  <div className="flex flex-wrap gap-4 mt-auto pt-6 border-t border-white/5">
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-grow flex items-center justify-center space-x-2 bg-accent hover:bg-white text-black font-bold px-6 py-4 rounded-2xl transition-all duration-300 shadow-lg shadow-accent/20 font-heading text-sm"
                    >
                      <span>Visit Live Site</span>
                      <FaExternalLinkAlt className="text-xs" />
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
