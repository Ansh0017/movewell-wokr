import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Form = () => {
  const [data, setData] = useState({ name: '', age: '', gender: '', height: '', weight: '', activity: '' });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('userData', JSON.stringify(data)); // Save data
    navigate('/pain');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      className="container mx-auto p-6 max-w-lg"
    >
      <h2 className="text-3xl font-bold text-green-600 mb-6">Tell Us About Yourself</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" placeholder="Name" value={data.name} onChange={(e) => setData({ ...data, name: e.target.value })} className="w-full p-3 border rounded-lg" required />
        <input type="number" placeholder="Age" value={data.age} onChange={(e) => setData({ ...data, age: e.target.value })} className="w-full p-3 border rounded-lg" required />
        <select value={data.gender} onChange={(e) => setData({ ...data, gender: e.target.value })} className="w-full p-3 border rounded-lg" required>
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
        <input type="number" placeholder="Height (cm)" value={data.height} onChange={(e) => setData({ ...data, height: e.target.value })} className="w-full p-3 border rounded-lg" required />
        <input type="number" placeholder="Weight (kg)" value={data.weight} onChange={(e) => setData({ ...data, weight: e.target.value })} className="w-full p-3 border rounded-lg" required />
        <select value={data.activity} onChange={(e) => setData({ ...data, activity: e.target.value })} className="w-full p-3 border rounded-lg" required>
          <option value="">Activity Level</option>
          <option value="low">Low</option>
          <option value="moderate">Moderate</option>
          <option value="high">High</option>
        </select>
        <motion.button
          whileHover={{ scale: 1.05 }}
          type="submit"
          className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold"
        >
          Next
        </motion.button>
      </form>
    </motion.div>
  );
};

export default Form;