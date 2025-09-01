import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'framer-motion';

const ServicesSection: React.FC = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const services = [
    {
      title: 'Développement Front-end',
      description: 'Création d\'interfaces utilisateur modernes et réactives avec Next.js et TailwindCSS pour une expérience utilisateur optimale sur tous les appareils.',
      image: 'https://images.pexels.com/photos/92904/pexels-photo-92904.jpeg',
      tags: ['Next.js', 'React', 'TailwindCSS', 'UI/UX'],
    },
    {
      title: 'Développement Back-end',
      description: 'Optimisation et finalisation de votre back-end existant basé sur MongoDB, avec renforcement de la sécurité et amélioration des performances.',
      image: 'https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg',
      tags: ['Node.js', 'Express', 'MongoDB', 'API REST'],
    },
    {
      title: 'Intégration & Déploiement',
      description: 'Déploiement complet de votre application, avec tests exhaustifs et configuration optimale pour garantir stabilité et performances.',
      image: 'https://images.pexels.com/photos/7988079/pexels-photo-7988079.jpeg',
      tags: ['CI/CD', 'Tests', 'Optimisation', 'DevOps'],
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-white" id="services">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Nos Services
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Solutions complètes pour finaliser et optimiser votre projet web sur mesure
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          className="grid grid-cols-1 lg:grid-cols-3 gap-10"
          variants={containerVariants}
          initial="hidden"
          animate={controls}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300"
              variants={itemVariants}
              whileHover={{
                y: -10,
                transition: { duration: 0.3 },
              }}
            >
              <div className="relative h-56 overflow-hidden">
                <motion.img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-all duration-500"
                  whileHover={{ scale: 1.05 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent"></div>
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{service.title}</h3>
                <p className="text-gray-700 mb-6">{service.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {service.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <motion.button
                  className="w-full py-3 mt-2 rounded-md bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-medium text-center"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  En savoir plus
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
