import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const PainSelection = () => {
  const navigate = useNavigate();

  const selectPain = (pain) => {
    localStorage.setItem('selectedPain', pain);
    navigate('/results');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="container mx-auto p-6 text-center"
    >
      <h2 className="text-3xl font-bold text-green-600 mb-6">Where Do You Feel Pain?</h2>
      <div className="grid grid-cols-3 gap-6">
        {[
          { id: 'shoulder', icon: 'fas fa-hand-paper', label: 'Shoulder' },
          { id: 'back', icon: 'fas fa-spine', label: 'Back' },
          { id: 'neck', icon: 'fas fa-head-side', label: 'Neck' }
        ].map((item) => (
          <motion.button
            key={item.id}
            whileHover={{ scale: 1.1, boxShadow: '0 10px 20px rgba(0,0,0,0.2)' }}
            onClick={() => selectPain(item.id)}
            className="bg-white p-6 rounded-lg shadow-md hover:bg-green-50"
          >
            <i className={`${item.icon} text-4xl text-green-600 mb-2`}></i>
            <p className="font-semibold">{item.label}</p>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

export default PainSelection;