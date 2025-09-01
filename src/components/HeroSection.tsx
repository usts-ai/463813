import React, { useEffect, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';

const HeroSection: React.FC = () => {
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    amount: 0.2,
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
  } as const;

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
      },
    },
  } as const;

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-to-br from-blue-50 to-white" id="hero">
      {/* Background animated shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 right-10 w-64 h-64 rounded-full bg-blue-100 opacity-30"
          animate={{
            x: [0, 20, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-20 left-10 w-40 h-40 rounded-full bg-indigo-100 opacity-40"
          animate={{
            x: [0, -30, 0],
            y: [0, 40, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute top-40 left-1/4 w-80 h-80 rounded-full bg-blue-50 opacity-20"
          animate={{
            x: [0, 40, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div className="container mx-auto px-4 md:px-6 z-10">
        <div className="flex flex-col lg:flex-row items-center">
          {/* Left column - Text content */}
          <motion.div
            ref={ref}
            className="w-full lg:w-1/2 mb-12 lg:mb-0 lg:pr-10"
            variants={containerVariants}
            initial="hidden"
            animate={controls}
          >
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 bg-gradient-to-r from-blue-700 to-indigo-900 bg-clip-text text-transparent"
              variants={itemVariants}
            >
              Développement Full Stack<br />
              <span className="text-2xl md:text-3xl lg:text-4xl text-gray-800">
                Reprise & Finalisation de Site Sur Mesure
              </span>
            </motion.h1>
            
            <motion.p
              className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed"
              variants={itemVariants}
            >
              Nous reprenons votre back-end existant et finalisons le développement de votre site sur mesure avec une interface moderne et réactive. Notre expertise garantit un produit final optimisé et sécurisé, prêt à être mis en ligne.
            </motion.p>
            
            <motion.div className="flex flex-col sm:flex-row gap-4" variants={itemVariants}>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 rounded-md bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-medium text-center shadow-lg hover:shadow-xl transform transition-all duration-300 hover:-translate-y-1"
              >
                Démarrer un projet
              </motion.a>
              <motion.a
                href="#services"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 rounded-md border border-blue-600 text-blue-700 font-medium text-center hover:bg-blue-50 transform transition-all duration-300"
              >
                Découvrir nos services
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right column - Hero illustration */}
          <motion.div
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="relative">
              <motion.div
                className="rounded-xl shadow-2xl overflow-hidden border border-gray-100"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src="https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg"
                  alt="Développement web professionnel"
                  className="w-full h-auto object-cover rounded-xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent rounded-xl"></div>
              </motion.div>

              {/* Floating elements */}
              <motion.div
                className="absolute -top-8 -right-8 bg-white p-4 rounded-lg shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
              >
                <div className="flex items-center">
                  <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
                  <p className="text-sm font-medium">Backend optimisé</p>
                </div>
              </motion.div>

              <motion.div
                className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.5 }}
              >
                <div className="flex items-center">
                  <div className="w-2 h-2 rounded-full bg-blue-500 mr-2"></div>
                  <p className="text-sm font-medium">Interface moderne</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
