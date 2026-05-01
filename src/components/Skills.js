import { motion } from 'framer-motion';
import { FaHtml5, FaCss3Alt, FaJs, FaBootstrap, FaJava, FaDatabase, FaGitAlt, FaGithub, FaWordpress } from 'react-icons/fa';
import { SiSpringboot, SiMysql, SiPostman, SiFigma, SiCanva, SiOdoo } from 'react-icons/si';

export default function Skills() {
  const skillCategories = [
    {
      name: 'Frontend',
      skills: [
        { name: 'HTML5', icon: <FaHtml5 />, color: 'text-orange-500', link: '#portfolio' },
        { name: 'CSS3', icon: <FaCss3Alt />, color: 'text-blue-500', link: '#portfolio' },
        { name: 'JavaScript', icon: <FaJs />, color: 'text-yellow-400', link: '#portfolio' },
        { name: 'Bootstrap', icon: <FaBootstrap />, color: 'text-purple-600', link: '#portfolio' }
      ]
    },
    {
      name: 'Backend',
      skills: [
        { name: 'Java', icon: <FaJava />, color: 'text-red-500', link: '#portfolio' },
        { name: 'Spring Boot', icon: <SiSpringboot />, color: 'text-green-500', link: '#portfolio' }
      ]
    },
    {
      name: 'Database',
      skills: [
        { name: 'SQL', icon: <FaDatabase />, color: 'text-blue-400', link: '#portfolio' },
        { name: 'MySQL', icon: <SiMysql />, color: 'text-blue-600', link: '#portfolio' }
      ]
    },
    {
      name: 'CMS / ERP',
      skills: [
        { name: 'WordPress', icon: <FaWordpress />, color: 'text-blue-500', link: '#portfolio' },
        { name: 'Odoo', icon: <SiOdoo />, color: 'text-purple-500', link: '#portfolio' }
      ]
    },
    {
      name: 'Tools',
      skills: [
        { name: 'Git', icon: <FaGitAlt />, color: 'text-orange-600', link: '#portfolio' },
        { name: 'GitHub', icon: <FaGithub />, color: 'text-white', link: '#portfolio' },
        { name: 'Postman', icon: <SiPostman />, color: 'text-orange-500', link: '#portfolio' }
      ]
    },
    {
      name: 'Design',
      skills: [
        { name: 'Figma', icon: <SiFigma />, color: 'text-pink-500', link: '#portfolio' },
        { name: 'Canva', icon: <SiCanva />, color: 'text-blue-400', link: '#portfolio' }
      ]
    }
  ];

  return (
    <section id="skills" className="py-12 sm:py-16 md:py-20 bg-[#1A1A1A] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16 md:mb-20"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold text-accent mb-4 tracking-tighter"
            style={{ textShadow: '0 0 20px rgba(20, 241, 217, 0.3)' }}
          >
            TECHNICAL SKILLS
          </h2>
          <p className="text-gray-400 text-sm sm:text-base md:text-lg tracking-widest uppercase">Expertise & Technologies</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              viewport={{ once: true }}
              className="bg-[#111] p-6 sm:p-8 rounded-2xl border border-white/5 hover:border-accent/30 transition-all duration-300 group shadow-lg"
            >
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-white mb-6 flex items-center">
                <span className="w-1.5 h-6 bg-accent mr-3 rounded-full"></span>
                {category.name}
              </h3>
              <div className="flex flex-wrap gap-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.a
                    key={skillIndex}
                    href={skill.link}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="flex flex-col items-center gap-2 group/skill cursor-pointer"
                  >
                    <div className={`text-3xl sm:text-4xl ${skill.color} p-2 bg-white/5 rounded-xl group-hover/skill:bg-white/10 transition-all duration-300`}>
                      {skill.icon}
                    </div>
                    <span className="text-gray-400 text-xs sm:text-sm font-medium group-hover/skill:text-white transition-colors">
                      {skill.name}
                    </span>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}