import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Results = () => {
  const [userData, setUserData] = useState({});
  const [pain, setPain] = useState('');
  const [bmi, setBmi] = useState(0);
  const [category, setCategory] = useState('');

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('userData'));
    const selectedPain = localStorage.getItem('selectedPain');
    setUserData(data);
    setPain(selectedPain);
    const calculatedBmi = (data.weight / ((data.height / 100) ** 2)).toFixed(2);
    setBmi(calculatedBmi);
    if (calculatedBmi < 18.5) setCategory('Underweight');
    else if (calculatedBmi < 25) setCategory('Normal');
    else if (calculatedBmi < 30) setCategory('Overweight');
    else setCategory('Obese');
  }, []);

  const getExercises = () => {
    const exercises = {
      shoulder: [
        { title: 'Shoulder Rolls', video: 'https://www.youtube.com/embed/dQw4w9WgXcQ' }, // Replace with real IDs
        { title: 'Arm Circles', video: 'https://www.youtube.com/embed/dQw4w9WgXcQ' }
      ],
      back: [
        { title: 'Cat-Cow Stretch', video: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
        { title: 'Child\'s Pose', video: 'https://www.youtube.com/embed/dQw4w9WgXcQ' }
      ],
      neck: [
        { title: 'Neck Tilts', video: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
        { title: 'Shoulder Shrugs', video: 'https://www.youtube.com/embed/dQw4w9WgXcQ' }
      ]
    };
    return exercises[pain] || [];
  };

  const getDiet = () => {
    if (category === 'Underweight') return ['Increase calories with nuts and avocados', 'Protein-rich meals'];
    if (category === 'Normal') return ['Balanced carbs, proteins, fats', 'Hydrate well'];
    return ['Portion control, veggies focus', 'Lean proteins'];
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      className="container mx-auto p-6 max-w-4xl"
    >
      <h2 className="text-3xl font-bold text-green-600 mb-6">Your Personalized Plan, {userData.name}</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-4">BMI & Lifestyle Advice</h3>
          <p><strong>BMI:</strong> {bmi} ({category})</p>
          <p><strong>Advice:</strong> Based on your {category} BMI and {userData.activity} activity, focus on {category === 'Normal' ? 'maintenance' : 'improvement'} with daily walks.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-4">Exercises for {pain.charAt(0).toUpperCase() + pain.slice(1)} Pain</h3>
          {getExercises().map((ex, idx) => (
            <div key={idx} className="mb-4">
              <p className="font-medium">{ex.title}</p>
              <iframe width="100%" height="200" src={ex.video} frameBorder="0" allowFullScreen></iframe>
            </div>
          ))}
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md md:col-span-2">
          <h3 className="text-xl font-semibold mb-4">Diet Plan</h3>
          <ul className="list-disc pl-6">
            {getDiet().map((item, idx) => <li key={idx}>{item}</li>)}
          </ul>
        </div>
      </div>
      <motion.button
        whileHover={{ scale: 1.05 }}
        onClick={() => window.location.reload()}
        className="mt-6 bg-green-600 text-white px-6 py-3 rounded-lg"
      >
        Start Over
      </motion.button>
    </motion.div>
  );
};

export default Results;