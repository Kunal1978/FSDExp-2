import { useState, useEffect } from 'react'
import { useTheme } from './context/ThemeContext'
import { useScrollPosition } from './hooks/useScrollPosition'
import { useWindowSize } from './hooks/useWindowSize'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useIntersectionObserver } from './hooks/useIntersectionObserver'

function App() {
  // Using custom hooks
  const { theme, toggleTheme, isDark } = useTheme()
  const { scrollY } = useScrollPosition()
  const { width } = useWindowSize()
  const [activeSection, setActiveSection] = useLocalStorage('activeSection', 'home')
  const [showContactForm, setShowContactForm] = useState(false)
  const [visitCount, setVisitCount] = useLocalStorage('visitCount', 0)

  // useEffect to track active section based on scroll position
  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'projects', 'contact']
    
    const updateActiveSection = () => {
      const scrollPosition = window.scrollY + 100 // Offset for fixed nav

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i])
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i])
          break
        }
      }
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection)
    
    return () => window.removeEventListener('scroll', updateActiveSection)
  }, [setActiveSection])

  // useEffect to track visit count (runs once on mount)
  useEffect(() => {
    setVisitCount(prev => prev + 1)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []) // Empty dependency array - runs only on mount

  // useEffect to show scroll indicator
  useEffect(() => {
    const nav = document.querySelector('nav')
    if (nav) {
      if (scrollY > 100) {
        nav.classList.add('shadow-lg')
      } else {
        nav.classList.remove('shadow-lg')
      }
    }
  }, [scrollY])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: 'smooth' })
    setActiveSection(sectionId)
  }

  // Using intersection observer for animation effects
  const [aboutRef, aboutVisible] = useIntersectionObserver({ threshold: 0.2 })
  const [skillsRef, skillsVisible] = useIntersectionObserver({ threshold: 0.2 })
  const [projectsRef, projectsVisible] = useIntersectionObserver({ threshold: 0.2 })

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gray-900 text-white' : 'bg-white'}`}>
      {/* Navigation */}
      <nav className={`fixed top-0 w-full backdrop-blur-sm z-50 shadow-sm transition-shadow ${
        isDark ? 'bg-gray-900/90' : 'bg-white/90'
      }`}>
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            John Doe
            {width < 768 && <span className="ml-2 text-sm font-normal text-gray-500">({visitCount} visits)</span>}
          </h1>
          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className={`px-3 py-1 rounded-lg transition ${
                isDark 
                  ? 'bg-gray-700 text-white hover:bg-gray-600' 
                  : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              }`}
              aria-label="Toggle theme"
            >
              {isDark ? '☀️' : '🌙'}
            </button>
            <div className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('home')} className={`hover:text-blue-600 transition ${activeSection === 'home' ? 'text-blue-600' : isDark ? 'text-gray-300' : 'text-gray-700'}`}>Home</button>
              <button onClick={() => scrollToSection('about')} className={`hover:text-blue-600 transition ${activeSection === 'about' ? 'text-blue-600' : isDark ? 'text-gray-300' : 'text-gray-700'}`}>About</button>
              <button onClick={() => scrollToSection('skills')} className={`hover:text-blue-600 transition ${activeSection === 'skills' ? 'text-blue-600' : isDark ? 'text-gray-300' : 'text-gray-700'}`}>Skills</button>
              <button onClick={() => scrollToSection('projects')} className={`hover:text-blue-600 transition ${activeSection === 'projects' ? 'text-blue-600' : isDark ? 'text-gray-300' : 'text-gray-700'}`}>Projects</button>
              <button onClick={() => scrollToSection('contact')} className={`hover:text-blue-600 transition ${activeSection === 'contact' ? 'text-blue-600' : isDark ? 'text-gray-300' : 'text-gray-700'}`}>Contact</button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-20 pb-16 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
              Hi, I'm <span className="text-blue-600">John Doe</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8">
              Full Stack Developer & UI/UX Designer
            </p>
            <p className="text-lg text-gray-500 mb-8 max-w-2xl mx-auto">
              I create beautiful, functional, and user-centered digital experiences that bring ideas to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => scrollToSection('projects')}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
              >
                View My Work
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition duration-300"
              >
                Get In Touch
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section 
        id="about" 
        ref={aboutRef}
        className={`py-16 transition-opacity duration-1000 ${
          isDark ? 'bg-gray-800' : 'bg-white'
        } ${aboutVisible ? 'opacity-100' : 'opacity-0'}`}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className={`text-4xl font-bold mb-8 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              About Me
            </h2>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <p className={`text-lg mb-6 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                  I'm a passionate developer with over 5 years of experience creating digital solutions.
                  I love turning complex problems into simple, beautiful designs.
                </p>
                <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                  When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects,
                  or enjoying outdoor activities.
                </p>
              </div>
              <div className={`p-8 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}>
                <h3 className={`text-2xl font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  Quick Facts
                </h3>
                <ul className={`text-left space-y-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  <li>🎓 Computer Science Graduate</li>
                  <li>💼 5+ Years Experience</li>
                  <li>🌍 Remote Work Enthusiast</li>
                  <li>🚀 Always Learning</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section 
        id="skills" 
        ref={skillsRef}
        className={`py-16 transition-opacity duration-1000 ${
          isDark ? 'bg-gray-700' : 'bg-gray-50'
        } ${skillsVisible ? 'opacity-100' : 'opacity-0'}`}
      >
        <div className="container mx-auto px-4">
          <h2 className={`text-4xl font-bold text-center mb-12 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Skills & Technologies
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              'React', 'JavaScript', 'Node.js', 'Python',
              'Tailwind CSS', 'TypeScript', 'MongoDB', 'AWS',
              'Git', 'Docker', 'Figma', 'Adobe XD'
            ].map((skill, index) => (
              <div 
                key={index} 
                className={`p-4 rounded-lg shadow-sm text-center hover:shadow-md transition ${
                  isDark ? 'bg-gray-800' : 'bg-white'
                }`}
              >
                <span className={`font-medium ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
                  {skill}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section 
        id="projects" 
        ref={projectsRef}
        className={`py-16 transition-opacity duration-1000 ${
          isDark ? 'bg-gray-800' : 'bg-white'
        } ${projectsVisible ? 'opacity-100' : 'opacity-0'}`}
      >
        <div className="container mx-auto px-4">
          <h2 className={`text-4xl font-bold text-center mb-12 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: 'E-Commerce Platform',
                description: 'Full-stack e-commerce solution with React, Node.js, and Stripe integration.',
                tech: ['React', 'Node.js', 'MongoDB']
              },
              {
                title: 'Task Management App',
                description: 'Collaborative task management tool with real-time updates and team features.',
                tech: ['React', 'Firebase', 'Tailwind']
              },
              {
                title: 'Weather Dashboard',
                description: 'Beautiful weather app with location-based forecasts and interactive maps.',
                tech: ['JavaScript', 'OpenWeather API', 'Chart.js']
              }
            ].map((project, index) => (
              <div 
                key={index} 
                className={`p-6 rounded-lg hover:shadow-lg transition duration-300 ${
                  isDark ? 'bg-gray-700' : 'bg-gray-50'
                }`}
              >
                <h3 className={`text-xl font-semibold mb-3 ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  {project.title}
                </h3>
                <p className={isDark ? 'text-gray-300' : 'text-gray-600'}>{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <span key={techIndex} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-8">Let's Work Together</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            I'm always interested in new opportunities and exciting projects.
            Let's discuss how we can bring your ideas to life!
          </p>
          <button
            onClick={() => setShowContactForm(!showContactForm)}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
          >
            {showContactForm ? 'Hide Contact Form' : 'Contact Me'}
          </button>
          {showContactForm && (
            <div className="mt-8 max-w-md mx-auto bg-white text-gray-900 p-6 rounded-lg">
              <form className="space-y-4">
                <input type="text" placeholder="Your Name" className="w-full p-3 border rounded" />
                <input type="email" placeholder="Your Email" className="w-full p-3 border rounded" />
                <textarea placeholder="Your Message" rows="4" className="w-full p-3 border rounded"></textarea>
                <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded font-semibold hover:bg-blue-700">
                  Send Message
                </button>
              </form>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2024 John Doe. All rights reserved.</p>
          <div className="flex justify-center space-x-6 mt-4">
            <a href="#" className="hover:text-blue-400 transition">LinkedIn</a>
            <a href="#" className="hover:text-blue-400 transition">GitHub</a>
            <a href="#" className="hover:text-blue-400 transition">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

