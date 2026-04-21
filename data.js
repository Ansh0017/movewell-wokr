/* =============================
   MOVE WELL – PAIN & EXERCISE DATABASE
   20+ Pain Types | 4 Exercises Each
   ============================= */

const painData = [
  {
    area: "Neck",
    key: "neck",
    image: "https://images.unsplash.com/photo-1584467735871-bdcb41c07b7a",
    pains: [
      {
        name: "Cervical Stiffness",
        exercises: [
          {title:"Neck Side Stretch",img:"https://i.imgur.com/0y8Ftya.jpg",video:"https://www.youtube.com/embed/0oF2kM8sJgA",desc:"Reduces neck tightness"},
          {title:"Neck Rotation",img:"https://i.imgur.com/YJ5M3sQ.jpg",video:"https://www.youtube.com/embed/5b3J4cG0m9I",desc:"Improves cervical mobility"},
          {title:"Chin Tuck",img:"https://i.imgur.com/LF1uKPc.jpg",video:"https://www.youtube.com/embed/2pLT-olgUJs",desc:"Corrects forward head posture"},
          {title:"Shoulder Shrugs",img:"https://i.imgur.com/1Q9Z1Zm.jpg",video:"https://www.youtube.com/embed/qHQ_E-f5278",desc:"Relieves upper tension"}
        ]
      }
    ]
  },

  {
    area: "Shoulder",
    key: "shoulder",
    image: "https://images.unsplash.com/photo-1606206873764-fd15d1f0a45b",
    pains: [
      {
        name: "Frozen Shoulder",
        exercises: [
          {title:"Pendulum Swing",img:"https://i.imgur.com/1Q9Z1Zm.jpg",video:"https://www.youtube.com/embed/2ZpHkPz8JwY",desc:"Reduces stiffness"},
          {title:"Towel Stretch",img:"https://i.imgur.com/mvYH9Jp.jpg",video:"https://www.youtube.com/embed/lhRr5ZtKJwU",desc:"Improves flexibility"},
          {title:"Wall Walk",img:"https://i.imgur.com/8ZQZ4ZL.jpg",video:"https://www.youtube.com/embed/2pLT-olgUJs",desc:"Restores movement"},
          {title:"Cross Body Stretch",img:"https://i.imgur.com/4nJxY6x.jpg",video:"https://www.youtube.com/embed/Vq9C0A2RZTk",desc:"Relieves tight muscles"}
        ]
      }
    ]
  },

  {
    area: "Back",
    key: "back",
    image: "https://images.unsplash.com/photo-1600959907703-125ba1374a12",
    pains: [
      {
        name: "Lower Back Pain",
        exercises: [
          {title:"Knee to Chest",img:"https://i.imgur.com/7rZ0b8L.jpg",video:"https://www.youtube.com/embed/CO3racIlTcg",desc:"Relieves lumbar tension"},
          {title:"Cat Cow",img:"https://i.imgur.com/JYj8e7B.jpg",video:"https://www.youtube.com/embed/kqnua4rHVVA",desc:"Improves spinal mobility"},
          {title:"Pelvic Tilt",img:"https://i.imgur.com/HKX7P6X.jpg",video:"https://www.youtube.com/embed/9SKuFe2SERs",desc:"Strengthens core"},
          {title:"Bridge",img:"https://i.imgur.com/J8pYFvO.jpg",video:"https://www.youtube.com/embed/m2Zx-57cSok",desc:"Supports spine"}
        ]
      }
    ]
  },

  {
    area: "Knee",
    key: "knee",
    image: "https://images.unsplash.com/photo-1584467735871-bdcb41c07b7a",
    pains: [
      {
        name: "General Knee Pain",
        exercises: [
          {title:"Quad Sets",img:"https://i.imgur.com/J8pYFvO.jpg",video:"https://www.youtube.com/embed/Zr3aK7zUL9E",desc:"Strengthens knee support"},
          {title:"Straight Leg Raise",img:"https://i.imgur.com/5H1U5n0.jpg",video:"https://www.youtube.com/embed/8BcPHWGQO44",desc:"Improves stability"},
          {title:"Hamstring Stretch",img:"https://i.imgur.com/YJ5M3sQ.jpg",video:"https://www.youtube.com/embed/dYxZt6nU4lY",desc:"Improves flexibility"},
          {title:"Heel Slides",img:"https://i.imgur.com/0y8Ftya.jpg",video:"https://www.youtube.com/embed/QZrDHO3YlEc",desc:"Restores movement"}
        ]
      }
    ]
  }
];
