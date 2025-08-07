import React from 'react';
import { Shield, Zap, Snowflake, CheckCircle } from 'lucide-react';

const TechnologySection = () => {
  const features = [
    {
      icon: Shield,
      title: 'High Durability',
      description: 'Frame structures are built to withstand harsh weather conditions for decades.'
    },
    {
      icon: Zap,
      title: 'Energy Efficient',
      description: 'Advanced insulation systems maintain optimal temperature year-round.'
    },
    {
      icon: Snowflake,
      title: 'Climate Control',
      description: 'Smart ventilation systems ensure perfect air quality and comfort.'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Building Homes with
                <span className="text-emerald-600 block">Advanced Technology</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Cottages and houses built with advanced frame technology. 
                We've gained widespread recognition across the country, 
                with many of our projects setting new standards in the industry.
              </p>
            </div>

            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1005058/pexels-photo-1005058.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="House Construction Frame"
                className="w-full h-80 object-cover rounded-2xl"
              />
            </div>
          </div>

          <div className="space-y-6">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start space-x-4 p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnologySection;