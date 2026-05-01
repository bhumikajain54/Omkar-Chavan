import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGraduationCap, FaExternalLinkAlt, FaEye, FaTimes } from 'react-icons/fa';

const Education = () => {
    const [selectedCert, setSelectedCert] = useState(null);
    const education = [
        {
            degree: "Master of Computer Applications (MCA)",
            institution: 'Mumbai University',
            year: 'Academic Graduate',
            field: 'Computer Science',
            score: 'CGPA: 8.30'
        },
        {
            degree: "Bachelor of Computer Applications (BCA)",
            institution: 'Mumbai University',
            year: 'Academic Graduate',
            field: 'Computer Science',
            score: 'CGPA: 8.75'
        }
    ];

    const certifications = [
        {
            name: 'IBM Certified Java Developer',
            issuer: 'IBM & IT Vedant',
            url: 'https://www.itvedant.com/courses/java-full-stack-developer-course',
            certificateUrl: '/Certificates/IBMCEP CEJAVA1IN Certificate _ IT Vedant.pdf'
        },
        {
            name: 'Java Full Stack Development',
            issuer: 'IT Vedant',
            url: 'https://www.itvedant.com/courses/java-full-stack-developer-course',
            certificateUrl: '/Certificates/Master in full stack web development with java .jpeg'
        },
        {
            name: 'Core Web Design',
            issuer: 'IT Vedant',
            url: 'https://www.itvedant.com/courses/ui-ux-design-course',
            certificateUrl: '/Certificates/core web design .jpeg'
        },
        {
            name: 'Programming Foundation & SQL',
            issuer: 'IT Vedant',
            url: 'https://www.itvedant.com/courses/java-full-stack-developer-course',
            certificateUrl: '/Certificates/sql.jpeg'
        }
    ];

    return (
        <section id="education" className="py-12 sm:py-16 md:py-20 bg-[#0D0D0D] overflow-hidden">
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
                        ACADEMIC & CERTIFICATIONS
                    </h2>
                    <p className="text-gray-400 text-sm sm:text-base md:text-lg tracking-widest">My Educational Foundation</p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16">
                    {/* Education Items */}
                    <div className="space-y-6 sm:space-y-8">
                        <h3 className="text-xl sm:text-2xl font-heading font-bold text-white mb-6 sm:mb-8 flex items-center">
                            <FaGraduationCap className="text-accent mr-3 sm:mr-4" />
                            Education
                        </h3>
                        {education.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-[#111] p-5 sm:p-8 rounded-2xl border border-white/5 hover:border-accent/30 transition-all duration-300 shadow-lg"
                            >
                                <div className="flex flex-wrap justify-between items-start gap-2 mb-4">
                                    <span className="text-accent text-[9px] sm:text-[10px] font-bold uppercase tracking-widest bg-accent/10 px-2.5 py-1 rounded-full">{item.year}</span>
                                    <span className="text-green-400 text-[10px] sm:text-xs font-bold bg-green-400/10 px-2.5 py-1 rounded-full border border-green-400/20">{item.score}</span>
                                </div>
                                <h4 className="text-lg sm:text-xl font-heading font-bold text-white mb-2">{item.degree}</h4>
                                <p className="text-accent text-xs sm:text-sm mb-1 font-medium">{item.field}</p>
                                <p className="text-gray-400 text-xs sm:text-sm">{item.institution}</p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Certifications */}
                    <div className="space-y-6 sm:space-y-8">
                        <h3 className="text-xl sm:text-2xl font-heading font-bold text-white mb-6 sm:mb-8 flex items-center">
                            <span className="w-7 h-7 sm:w-8 sm:h-8 bg-accent/10 rounded-lg flex items-center justify-center mr-3 sm:mr-4">
                                <span className="text-accent text-base sm:text-lg">★</span>
                            </span>
                            Certifications
                        </h3>
                        <div className="grid grid-cols-1 gap-5 sm:gap-6">
                            {certifications.map((cert, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: 30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.6, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className="bg-[#111] p-5 sm:p-6 rounded-2xl border border-white/5 hover:border-accent/30 transition-all duration-500 group relative overflow-hidden shadow-lg"
                                >
                                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-5">
                                        <div className="flex-1 min-w-0">
                                            <h4 className="text-base sm:text-lg font-heading font-bold text-white mb-1 group-hover:text-accent transition-colors truncate sm:whitespace-normal">{cert.name}</h4>
                                            <p className="text-gray-400 text-xs sm:text-sm">{cert.issuer}</p>
                                        </div>

                                        <div className="flex items-center gap-3 w-full sm:w-auto">
                                            <button
                                                onClick={() => setSelectedCert(cert)}
                                                className="flex-1 sm:flex-none flex items-center justify-center space-x-2 bg-white/5 hover:bg-accent/10 border border-white/10 hover:border-accent/40 px-4 py-2.5 rounded-xl text-[10px] sm:text-xs font-bold text-gray-300 hover:text-accent transition-all duration-300"
                                            >
                                                <FaEye className="text-[10px]" />
                                                <span>Preview</span>
                                            </button>

                                            <a
                                                href={cert.certificateUrl}
                                                download
                                                className="flex-1 sm:flex-none flex items-center justify-center space-x-2 bg-accent hover:bg-white text-black px-4 py-2.5 rounded-xl text-[10px] sm:text-xs font-bold transition-all duration-300 shadow-lg shadow-accent/20"
                                            >
                                                <FaExternalLinkAlt className="text-[10px]" />
                                                <span>Download</span>
                                            </a>
                                        </div>
                                    </div>

                                    {/* Subtle decorative element */}
                                    <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 translate-x-12 -translate-y-12 rotate-45 group-hover:translate-x-10 group-hover:-translate-y-10 transition-transform duration-700 hidden sm:block"></div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            {/* Certificate Preview Modal */}
            <AnimatePresence>
                {selectedCert && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedCert(null)}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/90 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-[#111] w-full max-w-5xl max-h-[90vh] rounded-2xl overflow-hidden relative border border-white/10 shadow-2xl flex flex-col"
                        >
                            {/* Modal Header */}
                            <div className="p-4 border-b border-white/5 flex justify-between items-center bg-[#111]">
                                <div>
                                    <h3 className="text-white font-heading font-bold text-lg">{selectedCert.name}</h3>
                                    <p className="text-gray-400 text-xs">{selectedCert.issuer}</p>
                                </div>
                                <button
                                    onClick={() => setSelectedCert(null)}
                                    className="p-2 hover:bg-white/5 rounded-full text-gray-400 hover:text-accent transition-colors"
                                >
                                    <FaTimes size={20} />
                                </button>
                            </div>

                            {/* Modal Content */}
                            <div className="flex-1 overflow-auto bg-[#050505] flex items-center justify-center p-4 sm:p-8">
                                {selectedCert.certificateUrl.toLowerCase().endsWith('.pdf') ? (
                                    <>
                                        {/* Desktop View: Iframe */}
                                        <div className="hidden md:block w-full h-full">
                                            <iframe
                                                src={`${selectedCert.certificateUrl}#toolbar=0`}
                                                className="w-full h-full min-h-[60vh] rounded-lg border-0"
                                                title={selectedCert.name}
                                            ></iframe>
                                        </div>
                                        {/* Mobile View: Professional Link Card */}
                                        <div className="md:hidden flex flex-col items-center justify-center text-center p-6 bg-white/5 rounded-3xl border border-white/10 w-full max-w-sm">
                                            <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mb-6">
                                                <FaExternalLinkAlt className="text-accent text-3xl" />
                                            </div>
                                            <h4 className="text-white font-bold text-lg mb-2">PDF Certificate</h4>
                                            <p className="text-gray-400 text-sm mb-8">PDF viewers are often restricted in mobile browsers. Please open in full screen to view.</p>
                                            <a
                                                href={selectedCert.certificateUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-full bg-accent hover:bg-white text-black font-bold py-4 rounded-2xl transition-all duration-300 shadow-lg shadow-accent/20 flex items-center justify-center space-x-2"
                                            >
                                                <FaEye />
                                                <span>View Full Screen</span>
                                            </a>
                                        </div>
                                    </>
                                ) : (
                                    <img
                                        src={selectedCert.certificateUrl}
                                        alt={selectedCert.name}
                                        className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                                    />
                                )}
                            </div>

                            {/* Modal Footer */}
                            <div className="p-4 border-t border-white/5 flex justify-end bg-[#111]">
                                <a
                                    href={selectedCert.certificateUrl}
                                    download
                                    className="flex items-center space-x-2 bg-accent hover:bg-white text-black px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300"
                                >
                                    <FaExternalLinkAlt size={14} />
                                    <span>Download Original</span>
                                </a>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Education;
