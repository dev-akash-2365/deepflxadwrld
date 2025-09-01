import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ExternalLink, ChevronRight, Check, BarChart, Tag } from 'lucide-react';
import projects, { Project } from '../data/projects';

const Portfolio: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Get all unique categories
  const categories = ['All', ...Array.from(new Set(projects.map(project => project.category)))];
  
  // Filter projects based on active category and search query
  const filteredProjects = projects
    .filter(project => {
      // Category filter
      if (activeCategory && activeCategory !== 'All') {
        if (project.category !== activeCategory) return false;
      }
      
      // Search filter (if search query exists)
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        return (
          project.title.toLowerCase().includes(query) || 
          project.description.toLowerCase().includes(query) ||
          project.technologies.some(tech => tech.toLowerCase().includes(query))
        );
      }
      
      return true;
    });
    
  const openProjectDetails = (project: Project) => {
    setSelectedProject(project);
  };

  const closeProjectDetails = () => {
    setSelectedProject(null);
  };

  // Custom hook for staggered animations
  const useStaggeredAnimation = (index: number) => {
    const cardRef = useRef(null);
    const cardInView = useInView(cardRef, { once: true, margin: "-50px" });
    
    return { 
      cardRef,
      cardAnimation: {
        opacity: cardInView ? 1 : 0,
        y: cardInView ? 0 : 20,
        transition: { duration: 0.5, delay: index * 0.1 }
      }
    };
  };

  // Project card component
  // Loading state for images
  const [imageLoaded, setImageLoaded] = useState<{[key: number]: boolean}>({});
  
  const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
    const { cardRef, cardAnimation } = useStaggeredAnimation(index);
    
    return (
      <motion.div
        ref={cardRef}
        animate={cardAnimation}
        initial={{ opacity: 0, y: 20 }}
        className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
        onClick={() => openProjectDetails(project)}
      >
        <div className="h-48 overflow-hidden relative">
          <div className="absolute top-0 right-0 bg-[#39FF14] text-black text-xs font-bold px-3 py-1 m-3 rounded-full z-10">
            {project.category}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-[1]"></div>
          {project.image ? (
            <>
              <img 
                src={project.image} 
                alt={project.title}
                className={`w-full h-full object-cover transform hover:scale-105 transition-transform duration-500 ${imageLoaded[project.id] ? 'opacity-100' : 'opacity-0'}`}
                onLoad={() => setImageLoaded(prev => ({ ...prev, [project.id]: true }))}
              />
              {!imageLoaded[project.id] && (
                <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
                  <Tag className="w-8 h-8 text-gray-400 animate-bounce" />
                </div>
              )}
            </>
          ) : (
            <div className="w-full h-full bg-gray-200 flex items-center justify-center">
              <Tag className="w-8 h-8 text-gray-400" />
            </div>
          )}
        </div>
        
        <div className="p-5">
          <h3 className="text-xl font-bold mb-2">{project.title}</h3>
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">{project.description}</p>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {project.technologies.slice(0, 3).map((tech, i) => (
              <span 
                key={i}
                className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded-full"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded-full">
                +{project.technologies.length - 3} more
              </span>
            )}
          </div>
          
          <div className="flex justify-between items-center">
            <div className="flex items-center text-xs text-gray-500">
              {project.results && (
                <span className="flex items-center">
                  <BarChart className="w-3 h-3 mr-1" />
                  {project.results.length} results
                </span>
              )}
            </div>
            <button 
              className="group relative flex items-center text-[#39FF14] text-sm font-medium hover:text-emerald-500 transition-colors"
            >
              <span className="absolute -top-8 right-0 bg-black text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Click to view details
              </span>
              View Details
              <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <section id="portfolio" className="py-20 bg-gray-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6 }}
          className="space-y-12"
        >
          <div className="text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-black mb-6">
              Our{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] to-emerald-400">
                Portfolio
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Explore our successful campaigns and projects that have delivered 
              exceptional results for our clients.
            </p>
            
            {/* Search input */}
            <div className="relative max-w-md mx-auto mb-8">
              <input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 pl-10 rounded-full border-2 border-gray-200 focus:border-[#39FF14] focus:outline-none focus:ring-2 focus:ring-[#39FF14]/20 transition-all"
              />
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2"
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {/* Category filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-2 sm:gap-4"
          >
            {categories.map((category, index) => (
              <button
                key={index}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center ${
                  activeCategory === category || (category === 'All' && !activeCategory)
                    ? 'bg-[#39FF14] text-black shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {activeCategory === category || (category === 'All' && !activeCategory) ? (
                  <Check className="w-4 h-4 mr-1" />
                ) : null}
                {category}
              </button>
            ))}
          </motion.div>

          {/* Project grid */}
          {/* Results count */}
          {(activeCategory !== null || searchQuery.trim() !== '') && (
            <div className="text-center mb-6">
              <p className="text-sm text-gray-500">
                Showing {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
                {activeCategory && activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
                {searchQuery.trim() !== '' ? ` for "${searchQuery}"` : ''}
              </p>
            </div>
          )}
          
          {/* Projects grid with responsive design */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {projects.length === 0 ? (
              <EmptyState />
            ) : filteredProjects.length > 0 ? (
              filteredProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full text-center py-16"
              >
                <p className="text-xl text-gray-500">No projects found in this category.</p>
                <button 
                  onClick={() => setActiveCategory('All')}
                  className="mt-4 px-6 py-2 bg-[#39FF14] text-black rounded-full font-medium hover:shadow-lg transition-all"
                >
                  View all projects
                </button>
              </motion.div>
            )}
          </motion.div>

          {/* Project details modal */}
          <AnimatePresence>
            {selectedProject && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 sm:p-0"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl"
                >
                <div className="relative">
                  {selectedProject.image ? (
                    <div className="h-64 sm:h-80 overflow-hidden">
                      <img 
                        src={selectedProject.image} 
                        alt={selectedProject.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                    </div>
                  ) : (
                    <div className="h-64 sm:h-80 bg-gray-200"></div>
                  )}

                  <button 
                    onClick={closeProjectDetails}
                    className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2 text-white hover:bg-white hover:text-black transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>

                  <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                    <span className="inline-block bg-[#39FF14] text-black text-sm font-medium px-3 py-1 rounded-full mb-3">
                      {selectedProject.category}
                    </span>
                    <h3 className="text-3xl sm:text-4xl font-bold text-white">{selectedProject.title}</h3>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="prose max-w-none">
                    <h4 className="text-2xl font-semibold mb-4">Project Overview</h4>
                    <p className="text-gray-700 mb-6">{selectedProject.description}</p>

                    <div className="mb-8">
                      <h4 className="text-lg font-semibold mb-3">Technologies Used</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.technologies.map((tech, i) => (
                          <span 
                            key={i}
                            className="text-sm bg-gray-100 text-gray-800 px-3 py-1 rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {selectedProject.results && (
                      <div className="mb-8">
                        <h4 className="text-lg font-semibold mb-3">Results</h4>
                        <ul className="space-y-2">
                          {selectedProject.results.map((result, i) => (
                            <li key={i} className="flex items-start">
                              <Check className="w-5 h-5 text-[#39FF14] mr-2 mt-0.5" />
                              <span>{result}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {selectedProject.testimonial && (
                      <div className="mb-8">
                        <h4 className="text-lg font-semibold mb-3">Client Testimonial</h4>
                        <div className="bg-gray-50 border-l-4 border-[#39FF14] p-5 rounded-lg italic">
                          <p className="text-gray-700 mb-3">"{selectedProject.testimonial.quote}"</p>
                          <p className="text-gray-900 font-medium">
                            {selectedProject.testimonial.author}
                            {selectedProject.testimonial.company && (
                              <span className="text-gray-600 font-normal"> — {selectedProject.testimonial.company}</span>
                            )}
                          </p>
                        </div>
                      </div>
                    )}

                    {selectedProject.link && (
                      <div className="flex justify-center mt-8">
                        <a 
                          href={selectedProject.link} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center bg-gradient-to-r from-[#39FF14] to-emerald-400 text-black font-medium px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-300"
                        >
                          Visit Project
                          <ExternalLink className="w-4 h-4 ml-2" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

// If no projects are available at all, show this message
const EmptyState = () => (
  <div className="text-center py-16">
    <div className="mx-auto w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-4">
      <Tag className="w-8 h-8 text-gray-400" />
    </div>
    <h3 className="text-xl font-semibold text-gray-800 mb-2">No projects available</h3>
    <p className="text-gray-500 mb-6">Check back later for our upcoming work</p>
  </div>
);

export default Portfolio;