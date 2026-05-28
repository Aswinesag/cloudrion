// ServiceDetail.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {serviceData, techLogos} from './servicedata';
import Steps from '../components/Steps.jsx'

const ServiceDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    projectType: '',
    message: '',
    budget: '',
    timeline: ''
  });

  const service = serviceData[slug];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your inquiry! We will contact you soon.');
  };

  const handleBackToServices = () => {
    navigate('/');
    setTimeout(() => {
      const servicesSection = document.getElementById('services');
      if (servicesSection) {
        servicesSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleViewPortfolio = () => {
    navigate('/');
    setTimeout(() => {
      const projectsSection = document.getElementById('projects');
      if (projectsSection) {
        projectsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4 sm:p-6">
        <div className="text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4 sm:mb-6">Service Not Found</h1>
          <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8">The service you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/')}
            className="px-6 sm:px-8 py-3 sm:py-4 bg-orange-500 hover:bg-orange-600 text-white text-sm sm:text-base font-semibold rounded-lg transition-colors duration-300"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white mt-16 sm:mt-20">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-3 sm:py-4">
          <button
            onClick={handleBackToServices}
            className="flex items-center text-gray-600 hover:text-orange-500 transition-colors text-sm sm:text-base"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Services
          </button>
        </div>
      </header>

      {/* Hero Section with Background Image */}
      <section className="relative py-10 sm:py-12 md:py-16 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")'
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/90 to-orange-600/90"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4">{service.title}</h1>
              <h2 className="text-base sm:text-lg md:text-xl mb-4 sm:mb-6 text-orange-100">{service.subtitle}</h2>
              <p className="text-sm sm:text-base md:text-lg text-orange-50 leading-relaxed">{service.description}</p>
            </div>
            <div className="lg:text-right">
              <img 
                src={service.heroImage} 
                alt={service.title}
                className="rounded-lg shadow-xl w-full max-w-xs sm:max-w-sm md:max-w-md mx-auto lg:ml-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-8 sm:py-10 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-10 md:gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* What We Build Section */}
            <section className="mb-12 sm:mb-14 md:mb-16">
              <h2 className="text-2xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-6 sm:mb-8">What We Build</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
                {service.whatWeBuild.map((item, index) => {
                  const getIcon = (item) => {
                    const iconMap = {
                      'Sales Pipeline Management Systems': '📊',
                      'Customer Data Management Platforms': '👥',
                      'Lead Scoring and Tracking Tools': '🎯',
                      'Marketing Automation Workflows': '🤖',
                      'Customer Support Ticketing Systems': '🎫',
                      'Analytics and Reporting Dashboards': '📈',
                      'Native iOS and Android Applications': '📱',
                      'Cross-Platform React Native Apps': '📲',
                      'Progressive Web Applications (PWA)': '🌐',
                      'E-commerce Mobile Applications': '🛒',
                      'Social Networking Apps': '💬',
                      'Business and Productivity Apps': '💼',
                      'Responsive Business Websites': '💻',
                      'E-commerce Platforms': '🛍️',
                      'Web Applications (SaaS)': '⚡',
                      'Content Management Systems': '📝',
                      'Landing Pages & Portfolios': '🎨',
                      'Progressive Web Applications': '🌐',
                      'SEO & Content Marketing Strategies': '🔍',
                      'Social Media Marketing Campaigns': '📱',
                      'Google Ads & PPC Management': '🎯',
                      'Email Marketing Automation': '📧',
                      'Brand Identity & Design': '🎨',
                      'Analytics & Performance Tracking': '📊',
                      'Custom E-commerce Websites': '🛒',
                      'Multi-vendor Marketplaces': '🏪',
                      'B2B E-commerce Platforms': '💼',
                      'Subscription-based Stores': '🔔',
                      'Mobile Commerce Apps': '📱',
                      'Inventory Management Systems': '📦',
                      'Cloud Infrastructure Setup': '☁️',
                      'Application Deployment Pipelines': '🚀',
                      'Database Migration Services': '💾',
                      'Backup & Recovery Systems': '🔒',
                      'Performance Monitoring Tools': '📈',
                      'Security & Compliance Solutions': '🛡️'
                    };
                    return iconMap[item] || '⭐';
                  };

                  return (
                    <div 
                      key={index} 
                      className="group bg-white border border-gray-200 rounded-xl p-4 sm:p-5 md:p-6 hover:shadow-lg hover:border-orange-300 transition-all duration-300 hover:-translate-y-1"
                    >
                      <div className="flex items-start space-x-3 sm:space-x-4">
                        <div className="flex-shrink-0">
                          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg flex items-center justify-center text-white text-lg sm:text-xl group-hover:scale-110 transition-transform duration-300">
                            {getIcon(item)}
                          </div>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-800 group-hover:text-orange-600 transition-colors duration-300 leading-relaxed text-xs sm:text-sm md:text-base">
                            {item}
                          </h3>
                        </div>
                      </div>
                      <div className="mt-3 sm:mt-4 h-1 bg-gradient-to-r from-orange-400 via-orange-300 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Services */}
            <section className="mb-12 sm:mb-14 md:mb-16">
              <h2 className="text-2xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-6 sm:mb-8">Our Services</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
                {service.services.map((serviceItem, index) => (
                  <div key={index} className="bg-white border border-gray-200 rounded-lg p-4 sm:p-5 md:p-6 shadow-sm hover:shadow-md transition-shadow">
                    <div className="text-2xl sm:text-3xl mb-3 sm:mb-4">{serviceItem.icon}</div>
                    <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 mb-2">{serviceItem.title}</h3>
                    <p className="text-xs sm:text-sm md:text-base text-gray-600">{serviceItem.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <Steps />

            {/* Project Types */}
            <section className="mb-12 sm:mb-14 md:mb-16">
              <h2 className="text-2xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-6 sm:mb-8">Project Types</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
                {service.projectTypes.map((project, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-4 sm:p-5 md:p-6">
                    <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-800 mb-2 sm:mb-3">{project.type}</h3>
                    <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4 line-clamp-2">{project.features}</p>
                    <div className="text-orange-600 font-medium text-xs sm:text-sm">{project.timeline}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Technologies */}
            <section className="mb-12 sm:mb-14 md:mb-16">
              <h2 className="text-2xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-6 sm:mb-8">Technologies We Use</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                {service.technologies.map((tech, index) => {
                  const logoUrl = techLogos[tech] || `https://via.placeholder.com/64x64/f97316/ffffff?text=${tech.charAt(0)}`;

                  return (
                    <div
                      key={index}
                      className="bg-white border border-gray-200 rounded-lg p-3 sm:p-4 hover:shadow-md transition-shadow duration-200 hover:border-orange-300 group"
                    >
                      <div className="flex flex-col items-center text-center">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 mb-2 sm:mb-3 flex items-center justify-center">
                          <img
                            src={logoUrl}
                            alt={tech}
                            className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-200"
                            onError={(e) => {
                              e.target.src = `https://via.placeholder.com/48x48/f97316/ffffff?text=${tech.charAt(0)}`;
                            }}
                          />
                        </div>
                        <span className="text-xs sm:text-sm font-medium text-gray-800 group-hover:text-orange-600 transition-colors duration-200">
                          {tech}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Contact Form Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-5 md:p-6 shadow-lg sticky top-24">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6">Start Your Project</h3>
              <form onSubmit={handleFormSubmit} className="space-y-3 sm:space-y-4">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">Company</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2.5 sm:py-3 px-4 sm:px-6 text-sm sm:text-base rounded-lg transition-colors duration-300"
                >
                  Get Free Consultation
                </button>
              </form>

              <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-gray-200">
                <div className="text-center">
                  <p className="text-xs sm:text-sm text-gray-600 mb-2">Get a response within</p>
                  <div className="text-xl sm:text-2xl font-bold text-orange-600">24 hours</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action - Updated with only View Portfolio button */}
      <section className="bg-gray-50 py-12 sm:py-14 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-3 sm:mb-4">Ready to Start Your Project?</h2>
          <p className="text-gray-600 text-sm sm:text-base md:text-lg mb-6 sm:mb-8">
            Let's discuss how we can help bring your vision to life with our expert development services.
          </p>
          <div className="flex justify-center">
            <button 
              onClick={handleViewPortfolio}
              className="px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-colors duration-300 shadow-lg hover:shadow-xl"
            >
              View Our Portfolio
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;
