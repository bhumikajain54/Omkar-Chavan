import { useState } from 'react';
import { FaPhone, FaEnvelope, FaLinkedin, FaDownload } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', phone: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="w-full bg-[#1A1A1A] flex items-center justify-center py-12 sm:py-16 md:py-20 px-4 sm:px-6 overflow-hidden">
      <div className="w-full max-w-6xl">
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold tracking-tight mb-4"
            style={{
              color: '#14F1D9',
              textShadow: '0 0 20px rgba(20, 241, 217, 0.3)',
            }}
          >
            Let's Work Together
          </h2>
          <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-xl mx-auto uppercase tracking-widest font-medium">
            Building digital products that matter.<br />
            Get in touch for a collaboration.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16">
          <div className="bg-[#111] p-8 sm:p-10 rounded-3xl border border-white/5 shadow-xl">
            <h3 className="text-xl sm:text-2xl font-heading font-bold text-white mb-8 flex items-center">
              <span className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center mr-4">
                <FaEnvelope className="text-accent text-base" />
              </span>
              Send a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-accent transition-all duration-300 text-sm"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-accent transition-all duration-300 text-sm"
                />
              </div>
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-accent transition-all duration-300 text-sm"
              />
              <textarea
                name="message"
                placeholder="Briefly describe your project or inquiry..."
                required
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-accent transition-all duration-300 resize-none text-sm"
              />
              <button
                type="submit"
                className="bg-accent hover:bg-white text-black font-bold px-10 py-4 rounded-full transition-all duration-500 transform hover:scale-105 uppercase text-xs tracking-widest w-full sm:w-auto shadow-lg shadow-accent/20"
              >
                Send Message
              </button>
            </form>
          </div>

          <div className="flex flex-col justify-center">
            <h3 className="text-xl sm:text-2xl font-heading font-bold text-white mb-8 flex items-center">
              <span className="w-1 h-8 bg-accent mr-4 rounded-full"></span>
              Direct Contact
            </h3>
            <div className="space-y-6">
              {/* Phone Card */}
              <a
                href="tel:+917710033800"
                className="bg-[#111] border border-white/5 rounded-3xl p-5 sm:p-6 flex items-center space-x-4 sm:space-x-5 hover:border-accent/40 transition-all duration-500 group relative overflow-hidden"
              >
                <div className="bg-accent/10 p-3.5 sm:p-4 rounded-2xl flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                  <FaPhone className="text-accent w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <p className="text-gray-500 text-[10px] uppercase tracking-[30%] font-bold mb-1">Phone</p>
                  <p className="text-white group-hover:text-accent transition-colors text-base sm:text-lg font-semibold">
                    +91-7710033800
                  </p>
                </div>
              </a>

              {/* Email Redirect Card */}
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=omkar2402chavan@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#111] border border-accent/20 rounded-3xl p-5 sm:p-6 flex items-center space-x-4 sm:space-x-5 hover:border-accent/50 transition-all duration-500 group relative overflow-hidden shadow-[0_0_30px_rgba(20,241,217,0.05)]"
              >
                <div className="bg-accent/10 p-3.5 sm:p-4 rounded-2xl flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                  <FaEnvelope className="text-accent w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0">
                  <p className="text-gray-500 text-[10px] uppercase tracking-[30%] font-bold mb-1">Email</p>
                  <p className="text-accent text-sm sm:text-lg font-bold truncate">
                    omkar2402chavan@gmail.com
                  </p>
                </div>
              </a>

              {/* LinkedIn Card */}
              <a
                href="https://www.linkedin.com/in/omkarchavan-/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#111] border border-white/5 rounded-3xl p-5 sm:p-6 flex items-center space-x-4 sm:space-x-5 hover:border-accent/40 transition-all duration-500 group relative overflow-hidden"
              >
                <div className="bg-accent/10 p-3.5 sm:p-4 rounded-2xl flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                  <FaLinkedin className="text-accent w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <p className="text-gray-500 text-[10px] uppercase tracking-[30%] font-bold mb-1">LinkedIn</p>
                  <p className="text-white group-hover:text-accent transition-colors text-base sm:text-lg font-semibold">
                    omkarchavan-
                  </p>
                </div>
              </a>

              {/* Download Resume Card */}
              <a
                href="/My Resume (7).pdf"
                download="Omkar_Chavan_Resume.pdf"
                className="bg-[#111] border border-accent/20 rounded-3xl p-5 sm:p-6 flex items-center space-x-4 sm:space-x-5 hover:border-accent/50 transition-all duration-500 group relative overflow-hidden shadow-[0_0_30px_rgba(20,241,217,0.05)]"
              >
                <div className="bg-accent/10 p-3.5 sm:p-4 rounded-2xl flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                  <FaDownload className="text-accent w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <p className="text-gray-500 text-[10px] uppercase tracking-[30%] font-bold mb-1">Resume</p>
                  <p className="text-accent text-sm sm:text-base font-bold uppercase tracking-widest">
                    Download CV
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
