import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Intro = () => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center min-h-screen bg-green-600">
      <motion.div
        initial={{ scale: 0, rotate: -180, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="text-center"
      >
        <motion.h1
          className="text-6xl font-bold text-white mb-4"
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          MoveWell
        </motion.h1>
        <p className="text-xl text-green-200 mb-8">Your Journey to Better Health Starts Here</p>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate('/form')}
          className="bg-white text-green-600 px-8 py-4 rounded-full font-semibold shadow-lg"
        >
          Get Started
        </motion.button>
      </motion.div>
    </div>
  );
};

export default Intro;