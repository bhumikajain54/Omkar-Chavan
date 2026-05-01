import { motion } from 'framer-motion';
import { FaBriefcase } from 'react-icons/fa';

const Experience = () => {
    const experiences = [
        {
            role: "Associate Project Lead",
            company: "LawCrust Global Consulting Solutions",
            location: "Mumbai, Maharashtra",
            period: "Oct 2024 - Apr 2025",
            description: "Leading technical projects and driving business-centric full stack solutions.",
            highlights: [
                "API automation and integration for sales workflows.",
                "Development of revenue-centric platforms handling 100% of company revenue.",
                "Product design, branding, and end-to-end launch management.",
                "Driving lead generation (4k–5k monthly) through optimized web solutions."
            ]
        }
    ];

    return (
        <section id="experience" className="py-12 sm:py-16 md:py-20 bg-[#1A1A1A] overflow-hidden">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-12 sm:mb-16 md:mb-20"
                >
                    <h2
                        className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold uppercase mb-4"
                        style={{
                            color: '#14F1D9',
                            textShadow: '0 0 20px rgba(20, 241, 217, 0.3)',
                        }}
                    >
                        PROFESSIONAL EXPERIENCE
                    </h2>
                    <p className="text-gray-400 text-sm sm:text-base md:text-lg tracking-widest uppercase">My Career Path</p>
                </motion.div>

                <div className="max-w-4xl mx-auto">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="relative pl-8 sm:pl-12 border-l-2 border-accent/30 last:border-0 pb-12"
                        >
                            {/* Dot */}
                            <div className="absolute -left-[11px] top-0 w-5 h-5 bg-accent rounded-full border-4 border-[#1A1A1A] shadow-lg shadow-accent/30"></div>

                            <div className="bg-[#111] p-6 sm:p-10 rounded-3xl border border-white/5 hover:border-accent/30 transition-all duration-300">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                                    <div>
                                        <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white mb-1">{exp.role}</h3>
                                        <div className="flex items-center gap-2 text-accent font-semibold">
                                            <FaBriefcase className="text-sm" />
                                            <span>{exp.company}</span>
                                        </div>
                                    </div>
                                    <div className="text-left md:text-right">
                                        <span className="inline-block bg-accent/10 text-accent px-4 py-1.5 rounded-full text-sm font-bold border border-accent/20 mb-2">
                                            {exp.period}
                                        </span>
                                        <p className="text-gray-500 text-xs uppercase tracking-wider">{exp.location}</p>
                                    </div>
                                </div>

                                <p className="text-gray-300 mb-8 leading-relaxed italic">
                                    "{exp.description}"
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {exp.highlights.map((highlight, i) => (
                                        <div key={i} className="flex items-start gap-3 bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                                            <span className="text-accent mt-1 text-lg">✓</span>
                                            <p className="text-gray-400 text-sm leading-snug">{highlight}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
