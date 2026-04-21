/* =============================
   MOVE WELL – MAIN APPLICATION LOGIC
   ============================= */

// DOM Elements
const painGrid = document.getElementById("painGrid");
const exerciseSection = document.getElementById("exerciseSection");
const exerciseGrid = document.getElementById("exerciseGrid");
const selectedPainTitle = document.getElementById("selectedPainTitle");

// Render Pain Areas
function renderPainAreas(){
  painGrid.innerHTML = "";
  painData.forEach(area => {
    const card = document.createElement("div");
    card.className = "card img-card";
    card.innerHTML = `
      <img src="${area.image}" alt="${area.area}">
      <h4>${area.area}</h4>
      <p>Tap to explore pain types</p>
    `;

    card.onclick = () => renderPainTypes(area);
    painGrid.appendChild(card);
  });
}

// Render Pain Types
function renderPainTypes(area){
  exerciseSection.scrollIntoView({behavior:"smooth"});
  selectedPainTitle.innerText = area.area + " Pain Relief";
  exerciseGrid.innerHTML = "";

  area.pains.forEach(pain => {
    const painCard = document.createElement("div");
    painCard.className = "card";
    painCard.innerHTML = `<h4>${pain.name}</h4><p>Select exercises below</p>`;

    pain.exercises.forEach(ex => {
      const exCard = document.createElement("div");
      exCard.className = "card";
      exCard.innerHTML = `
        <h5>${ex.title}</h5>
        <img src="${ex.img}" alt="${ex.title}">
        <p>${ex.desc}</p>
        <iframe src="${ex.video}" allowfullscreen></iframe>
      `;
      painCard.appendChild(exCard);
    });

    exerciseGrid.appendChild(painCard);
  });
}

// BMI Calculator
function calculateBMI(){
  const age = document.getElementById("age").value;
  const weight = document.getElementById("weight").value;
  const height = document.getElementById("height").value / 100;

  if(!age || !weight || !height){
    alert("Please fill all details");
    return;
  }

  const bmi = (weight / (height * height)).toFixed(1);
  let result = "";

  if(bmi < 18.5) result = "Underweight – Muscle & nutrition focus";
  else if(bmi < 24.9) result = "Healthy – Maintain routine";
  else if(bmi < 29.9) result = "Overweight – Fat loss & mobility";
  else result = "Obese – Medical supervision recommended";

  document.getElementById("bmiResult").innerHTML = `<h3>BMI: ${bmi}</h3><p>${result}</p>`;
}

// Theme Toggle
function toggleTheme(){
  document.body.classList.toggle("light");
}

// Init
renderPainAreas();
