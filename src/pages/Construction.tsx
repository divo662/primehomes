import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Snowflake, Hammer, Clock, Award, CheckCircle } from 'lucide-react';

const Construction = () => {
  const technologies = [
    {
      icon: Shield,
      title: 'High Durability',
      description: 'Frame structures are built to withstand harsh weather conditions for decades.',
      details: 'Our advanced frame technology uses premium materials that resist moisture, insects, and structural degradation.'
    },
    {
      icon: Zap,
      title: 'Energy Efficient',
      description: 'Advanced insulation systems maintain optimal temperature year-round.',
      details: 'Superior insulation reduces energy costs by up to 40% compared to traditional construction methods.'
    },
    {
      icon: Snowflake,
      title: 'Climate Control',
      description: 'Smart ventilation systems ensure perfect air quality and comfort.',
      details: 'Integrated HVAC systems with smart controls maintain ideal indoor climate automatically.'
    }
  ];

  const process = [
    {
      step: 1,
      title: 'Design & Planning',
      description: 'Detailed architectural plans and engineering specifications',
      duration: '2-3 weeks'
    },
    {
      step: 2,
      title: 'Foundation',
      description: 'Concrete foundation and utility connections',
      duration: '1-2 weeks'
    },
    {
      step: 3,
      title: 'Frame Construction',
      description: 'Advanced frame assembly with precision engineering',
      duration: '3-4 weeks'
    },
    {
      step: 4,
      title: 'Exterior & Roofing',
      description: 'Weather-resistant exterior and premium roofing systems',
      duration: '2-3 weeks'
    },
    {
      step: 5,
      title: 'Interior Finishing',
      description: 'Complete interior work including flooring, fixtures, and paint',
      duration: '3-4 weeks'
    },
    {
      step: 6,
      title: 'Final Inspection',
      description: 'Quality assurance and final walkthrough',
      duration: '1 week'
    }
  ];

  const benefits = [
    'Faster construction timeline',
    'Superior energy efficiency',
    'Earthquake resistant design',
    'Customizable floor plans',
    'Lower maintenance costs',
    'Environmentally friendly materials'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-20 bg-cover bg-center repeat-no-repeat opacity-90 bg-opacity-50" style={{ backgroundImage: "url('https://i.pinimg.com/736x/de/76/c4/de76c4bee7b3e3a24c213111ff4b15c6.jpg')" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Advanced Construction
              <span className="text-emerald-400 block">Technology</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Building the future with innovative frame construction technology. 
              Faster, stronger, and more efficient than traditional methods.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Construction Technologies
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We use cutting-edge technology and premium materials to build homes that last.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {technologies.map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mb-6">
                  <tech.icon className="h-8 w-8 text-emerald-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {tech.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {tech.description}
                </p>
                <p className="text-sm text-gray-500">
                  {tech.details}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Construction Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Construction Process
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From design to completion, we follow a proven process to deliver your dream home.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {process.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-gray-50 rounded-2xl p-6 h-full">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold mr-4">
                      {step.step}
                    </div>
                    <div className="text-sm text-emerald-600 font-medium">
                      {step.duration}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Why Choose Frame Construction?
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Our advanced frame construction method offers numerous advantages over traditional building techniques.
              </p>
              
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center"
                  >
                    <CheckCircle className="h-6 w-6 text-emerald-600 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative"
            >
              <img
                src="https://images.pexels.com/photos/1005058/pexels-photo-1005058.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Frame Construction"
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-emerald-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Build Your Dream Home?
            </h2>
            <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
              Contact us today to learn more about our construction process and get started on your project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-emerald-600 px-8 py-4 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                Get Free Consultation
              </button>
              <button className="border border-white text-white px-8 py-4 rounded-lg font-medium hover:bg-white hover:text-emerald-600 transition-colors">
                View Our Portfolio
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Construction;