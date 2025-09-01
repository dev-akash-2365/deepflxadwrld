import React, { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { 
  Phone, Mail, MapPin, Instagram, Facebook, ExternalLink, Send, 
  MessageCircle, User, Briefcase, Globe, ArrowRight, ArrowLeft, Check, X, AlertCircle
} from 'lucide-react';

const Contact: React.FC = () => {
  const ref = useRef(null);
  const formRef = useRef<HTMLFormElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<{
    show: boolean;
    type: 'success' | 'error';
    message: string;
  }>({ show: false, type: 'success', message: '' });
  
  // Show toast notification
  const showToast = (type: 'success' | 'error', message: string) => {
    setToast({ show: true, type, message });
    
    // Auto-hide toast after 5 seconds
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 5000);
  };
  
  const [formData, setFormData] = useState({
    // Personal Info
    name: '',
    email: '',
    phone: '',
    // Business Info
    companyName: '',
    businessType: '',
    website: '',
    // Project Info
    serviceInterest: '',
    budget: '',
    timeline: '',
    // Message
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    console.log(`Field change: ${name} = ${value}`);
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  const nextStep = () => {
    setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    setCurrentStep(currentStep - 1);
  };

  // Handle form submission using hidden iframe technique to avoid CORS
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formRef.current) return;
    
    setIsSubmitting(true);
    
    try {
      console.log("Submitting form data:", formData);
      
      // Add an event listener to the iframe to detect when the form submission is complete
      if (iframeRef.current) {
        iframeRef.current.onload = () => {
          // Show success toast
          showToast('success', 'Thank you! Your message has been sent successfully.');
          
          // Reset form
          setFormData({
            name: '', email: '', phone: '', companyName: '', businessType: '',
            website: '', serviceInterest: '', budget: '', timeline: '', message: ''
          });
          
          // Return to first step
          setCurrentStep(1);
          
          // Reset submitting state
          setIsSubmitting(false);
        };
      }
      
      // Submit the form to the iframe
      formRef.current.submit();
      
    } catch (error) {
      // Show error toast
      showToast('error', 'Failed to send message. Please try again later.');
      console.error('Form submission error:', error);
      setIsSubmitting(false);
    }
    
    // Set a fallback timeout in case the iframe doesn't trigger onload
    setTimeout(() => {
      if (isSubmitting) {
        setIsSubmitting(false);
      }
    }, 8000);
  };

  // Animation variants for parent containers
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  };

  // Animation variants for child items
  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="contact" className="py-20 bg-gray-900" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Let's{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] to-emerald-400">
              Connect
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ready to grow your business? Get in touch for a free strategy consultation
          </p>
          
          {/* Toast Notifications */}
          <AnimatePresence>
            {toast.show && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className={`fixed top-6 right-6 z-50 p-4 rounded-xl shadow-xl flex items-center gap-3 max-w-md ${
                  toast.type === 'success' 
                    ? 'bg-gradient-to-r from-[#39FF14]/90 to-emerald-400/90 text-black' 
                    : 'bg-gradient-to-r from-red-500/90 to-pink-600/90 text-white'
                } backdrop-blur-sm`}
              >
                <div className={`rounded-full p-1 ${toast.type === 'success' ? 'bg-white/20' : 'bg-black/20'}`}>
                  {toast.type === 'success' ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <AlertCircle className="w-5 h-5" />
                  )}
                </div>
                <p className="flex-1">{toast.message}</p>
                <button
                  onClick={() => setToast(prev => ({ ...prev, show: false }))}
                  className="text-current opacity-70 hover:opacity-100 transition-opacity"
                >
                  <X className="w-5 h-5" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid lg:grid-cols-2 gap-12"
        >
          {/* Contact Form */}
          <motion.div variants={itemVariants}>
            {/* Hidden iframe for form submission without page redirect */}
            <iframe 
              name="contactFormFrame" 
              id="contactFormFrame"
              ref={iframeRef}
              style={{ display: 'none' }} 
              title="Contact form submission frame"
            ></iframe>
            
            <form 
              ref={formRef}
              onSubmit={handleSubmit} 
              target="contactFormFrame"
              action="https://formsubmit.co/deepflxadwrld@gmail.com"
              method="POST"
              className="bg-white rounded-3xl p-8 shadow-2xl"
              encType="multipart/form-data"
              noValidate
            >
              <h3 className="text-2xl font-bold text-black mb-6">Send us a message</h3>
              
              {/* Progress Indicator */}
              <div className="mb-6">
                <div className="flex justify-between items-center">
                  {[1, 2, 3, 4].map((step) => (
                    <div key={step} className="flex flex-col items-center">
                      <div 
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                          step === currentStep 
                            ? 'bg-[#39FF14] text-black' 
                            : step < currentStep 
                              ? 'bg-emerald-500 text-white' 
                              : 'bg-gray-200 text-gray-500'
                        }`}
                      >
                        {step < currentStep ? <Check className="w-4 h-4" /> : step}
                      </div>
                      <span className="text-xs mt-1 text-gray-500">
                        {step === 1 ? 'Personal' : 
                         step === 2 ? 'Business' : 
                         step === 3 ? 'Project' : 'Message'}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="w-full bg-gray-200 h-1 mt-3 rounded-full">
                  <div 
                    className="bg-gradient-to-r from-[#39FF14] to-emerald-400 h-full rounded-full transition-all duration-300" 
                    style={{ width: `${(currentStep / 4) * 100}%` }}
                  ></div>
                </div>
              </div>
              
              <AnimatePresence mode="wait">
                {/* Step 1: Personal Information */}
                {currentStep === 1 && (
                  <motion.div 
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center gap-2 text-black mb-4">
                      <User className="w-5 h-5" />
                      <h4 className="font-bold">Personal Information</h4>
                    </div>
                    
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                        Your Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#39FF14]/20 focus:border-[#39FF14] transition-all duration-300"
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#39FF14]/20 focus:border-[#39FF14] transition-all duration-300"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#39FF14]/20 focus:border-[#39FF14] transition-all duration-300"
                        placeholder="+91 1234567890"
                      />
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="button"
                      onClick={nextStep}
                      className="w-full bg-gradient-to-r from-[#39FF14] to-emerald-400 text-black font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-[#39FF14]/25 transition-all duration-300 flex items-center justify-center space-x-2"
                    >
                      <span>Next Step</span>
                      <ArrowRight className="w-5 h-5" />
                    </motion.button>
                  </motion.div>
                )}

                {/* Step 2: Business Information */}
                {currentStep === 2 && (
                  <motion.div 
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center gap-2 text-black mb-4">
                      <Briefcase className="w-5 h-5" />
                      <h4 className="font-bold">Business Information</h4>
                    </div>
                    
                    <div>
                      <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 mb-2">
                        Company/Business Name
                      </label>
                      <input
                        type="text"
                        id="companyName"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#39FF14]/20 focus:border-[#39FF14] transition-all duration-300"
                        placeholder="Your Company Name"
                      />
                    </div>

                    <div>
                      <label htmlFor="businessType" className="block text-sm font-medium text-gray-700 mb-2">
                        Business Type/Industry
                      </label>
                      <select
                        id="businessType"
                        name="businessType"
                        value={formData.businessType}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#39FF14]/20 focus:border-[#39FF14] transition-all duration-300"
                      >
                        <option value="">Select Industry</option>
                        <option value="E-commerce">E-commerce</option>
                        <option value="Retail">Retail</option>
                        <option value="Services">Services</option>
                        <option value="Healthcare">Healthcare</option>
                        <option value="Technology">Technology</option>
                        <option value="Education">Education</option>
                        <option value="Real Estate">Real Estate</option>
                        <option value="Food & Beverage">Food & Beverage</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="website" className="block text-sm font-medium text-gray-700 mb-2">
                        Website (if any)
                      </label>
                      <input
                        type="url"
                        id="website"
                        name="website"
                        value={formData.website}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#39FF14]/20 focus:border-[#39FF14] transition-all duration-300"
                        placeholder="https://yourwebsite.com"
                      />
                    </div>

                    <div className="flex gap-4">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="button"
                        onClick={prevStep}
                        className="w-1/2 border border-gray-300 text-gray-700 font-bold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2"
                      >
                        <ArrowLeft className="w-5 h-5" />
                        <span>Previous</span>
                      </motion.button>
                      
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="button"
                        onClick={nextStep}
                        className="w-1/2 bg-gradient-to-r from-[#39FF14] to-emerald-400 text-black font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-[#39FF14]/25 transition-all duration-300 flex items-center justify-center space-x-2"
                      >
                        <span>Next</span>
                        <ArrowRight className="w-5 h-5" />
                      </motion.button>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Project Details */}
                {currentStep === 3 && (
                  <motion.div 
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center gap-2 text-black mb-4">
                      <Globe className="w-5 h-5" />
                      <h4 className="font-bold">Project Details</h4>
                    </div>
                    
                    <div>
                      <label htmlFor="serviceInterest" className="block text-sm font-medium text-gray-700 mb-2">
                        Services You're Interested In <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="serviceInterest"
                        name="serviceInterest"
                        value={formData.serviceInterest}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#39FF14]/20 focus:border-[#39FF14] transition-all duration-300"
                      >
                        <option value="">Select Service</option>
                        <option value="Social Media Marketing">Social Media Marketing</option>
                        <option value="SEO">Search Engine Optimization (SEO)</option>
                        <option value="Content Marketing">Content Marketing</option>
                        <option value="Email Marketing">Email Marketing</option>
                        <option value="PPC Advertising">PPC Advertising</option>
                        <option value="Website Development">Website Development</option>
                        <option value="Branding">Branding</option>
                        <option value="Consulting">Consulting</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-2">
                        Budget Range
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#39FF14]/20 focus:border-[#39FF14] transition-all duration-300"
                      >
                        <option value="">Select Budget Range</option>
                        <option value="Less than ₹10,000">Less than ₹10,000</option>
                        <option value="₹10,000 - ₹25,000">₹10,000 - ₹25,000</option>
                        <option value="₹25,000 - ₹50,000">₹25,000 - ₹50,000</option>
                        <option value="₹50,000 - ₹100,000">₹50,000 - ₹100,000</option>
                        <option value="More than ₹100,000">More than ₹100,000</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="timeline" className="block text-sm font-medium text-gray-700 mb-2">
                        Timeline
                      </label>
                      <select
                        id="timeline"
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#39FF14]/20 focus:border-[#39FF14] transition-all duration-300"
                      >
                        <option value="">Select Timeline</option>
                        <option value="Immediately">Immediately</option>
                        <option value="Within 1 month">Within 1 month</option>
                        <option value="1-3 months">1-3 months</option>
                        <option value="3-6 months">3-6 months</option>
                        <option value="Not sure yet">Not sure yet</option>
                      </select>
                    </div>

                    <div className="flex gap-4">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="button"
                        onClick={prevStep}
                        className="w-1/2 border border-gray-300 text-gray-700 font-bold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2"
                      >
                        <ArrowLeft className="w-5 h-5" />
                        <span>Previous</span>
                      </motion.button>
                      
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="button"
                        onClick={nextStep}
                        className="w-1/2 bg-gradient-to-r from-[#39FF14] to-emerald-400 text-black font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-[#39FF14]/25 transition-all duration-300 flex items-center justify-center space-x-2"
                      >
                        <span>Next</span>
                        <ArrowRight className="w-5 h-5" />
                      </motion.button>
                    </div>
                  </motion.div>
                )}

                {/* Step 4: Message */}
                {currentStep === 4 && (
                  <motion.div 
                    key="step4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center gap-2 text-black mb-4">
                      <MessageCircle className="w-5 h-5" />
                      <h4 className="font-bold">Message & Submit</h4>
                    </div>
                    
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                        Your Message <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message || ''}
                        onChange={handleInputChange}
                        required
                        rows={5}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#39FF14]/20 focus:border-[#39FF14] transition-all duration-300 resize-none"
                        placeholder="Tell us about your project or business goals..."
                      />
                    </div>

                    {/* FormSubmit configuration fields */}
                    <input type="hidden" name="_subject" value={`New inquiry from ${formData.name}`} />
                    <input type="hidden" name="_template" value="table" />
                    <input type="hidden" name="_captcha" value="false" />
                    <input type="hidden" name="_next" value={window.location.origin + window.location.pathname} />
                    <input type="hidden" name="_autoresponse" value="Thank you for contacting DeepFlx Adwrld! We've received your message and will get back to you shortly." />
                    
                    {/* Essential: All form data fields as hidden inputs for FormSubmit */}
                    <input type="hidden" name="Name" value={formData.name} />
                    <input type="hidden" name="Email" value={formData.email} />
                    <input type="hidden" name="Phone" value={formData.phone} />
                    <input type="hidden" name="Company" value={formData.companyName} />
                    <input type="hidden" name="Business_Type" value={formData.businessType} />
                    <input type="hidden" name="Website" value={formData.website} />
                    <input type="hidden" name="Service_Interest" value={formData.serviceInterest} />
                    <input type="hidden" name="Budget" value={formData.budget} />
                    <input type="hidden" name="Timeline" value={formData.timeline} />
                    <input type="hidden" name="Message" value={formData.message} />
                    
                    {/* Honeypot field to prevent spam - FormSubmit uses this */}
                    <input 
                      type="text" 
                      name="_honey" 
                      style={{display: 'none'}} 
                      tabIndex={-1} 
                      autoComplete="off"
                    />
                    
                    {/* Success message will be shown on the redirect page */}

                    <div className="flex gap-4">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="button"
                        onClick={prevStep}
                        className="w-1/2 border border-gray-300 text-gray-700 font-bold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2"
                      >
                        <ArrowLeft className="w-5 h-5" />
                        <span>Previous</span>
                      </motion.button>
                      
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={isSubmitting}
                        className="w-1/2 bg-gradient-to-r from-[#39FF14] to-emerald-400 text-black font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-[#39FF14]/25 transition-all duration-300 flex items-center justify-center space-x-2"
                      >
                        {isSubmitting ? (
                          <>
                            <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-solid border-black border-r-transparent"></span>
                            <span className="ml-2">Sending...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-5 h-5" />
                            <span>Submit</span>
                          </>
                        )}
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Get in touch</h3>
              <p className="text-gray-300 leading-relaxed mb-8">
                Ready to transform your business with powerful digital marketing? Let's discuss your goals and create a strategy that delivers results.
              </p>
            </div>

            <div className="space-y-6">
              <motion.a
                whileHover={{ x: 5 }}
                href="tel:+917991978160"
                className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-[#39FF14]/10 rounded-xl flex items-center justify-center">
                  <Phone className="w-6 h-6 text-[#39FF14]" />
                </div>
                <div>
                  <p className="text-white font-medium">Phone</p>
                  <p className="text-gray-400 group-hover:text-[#39FF14] transition-colors">+91 7991978160</p>
                </div>
              </motion.a>

              <motion.a
                whileHover={{ x: 5 }}
                href="mailto:deepflxadwrld@gmail.com"
                className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-[#39FF14]/10 rounded-xl flex items-center justify-center">
                  <Mail className="w-6 h-6 text-[#39FF14]" />
                </div>
                <div>
                  <p className="text-white font-medium">Email</p>
                  <p className="text-gray-400 group-hover:text-[#39FF14] transition-colors">deepflxadwrld@gmail.com</p>
                </div>
              </motion.a>

              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl"
              >
                <div className="w-12 h-12 bg-[#39FF14]/10 rounded-xl flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-[#39FF14]" />
                </div>
                <div>
                  <p className="text-white font-medium">Location</p>
                  <p className="text-gray-400">Gorakhpur, India</p>
                </div>
              </motion.div>
            </div>

            <div className="pt-8">
              <h4 className="text-white font-semibold mb-4">Follow us</h4>
              <div className="flex space-x-4">
                <motion.a
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="https://wa.me/917991978160?text=Hi%20Deepflx%20Adwrld,%20I'm%20interested%20in%20your%20digital%20marketing%20services"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center shadow-lg hover:shadow-green-500/25 transition-all duration-300"
                >
                  <MessageCircle className="w-6 h-6 text-white" />
                </motion.a>

                <motion.a
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="https://instagram.com/deepflxadwrld"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg hover:shadow-pink-500/25 transition-all duration-300"
                >
                  <Instagram className="w-6 h-6 text-white" />
                </motion.a>

                <motion.a
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="https://www.facebook.com/profile.php?id=61574717490352"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg hover:shadow-blue-600/25 transition-all duration-300"
                >
                  <Facebook className="w-6 h-6 text-white" />
                </motion.a>

                <motion.a
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="https://linktr.ee/_deepakrex"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gradient-to-r from-[#39FF14] to-emerald-400 rounded-xl flex items-center justify-center shadow-lg hover:shadow-[#39FF14]/25 transition-all duration-300"
                >
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <ExternalLink className="w-6 h-6 text-black" />
                  </motion.div>
                </motion.a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;