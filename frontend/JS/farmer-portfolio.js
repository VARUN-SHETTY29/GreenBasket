// farmer-portfolio.js
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("farmer-portfolio-grid");

  const farmers = [
    {
      name: "Ravi Kumar",
      avatar: "https://images.pexels.com/photos/2998377/pexels-photo-2998377.jpeg?auto=compress&cs=tinysrgb&w=200",
      location: "Coimbatore, TN",
      speciality: "Leafy vegetables",
      rating: 4.8,
      stories: [
        "https://images.pexels.com/photos/2962305/pexels-photo-2962305.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/1974639/pexels-photo-1974639.jpeg?auto=compress&cs=tinysrgb&w=600",
      ],
    },
    {
      name: "Meera Gowda",
      avatar: "https://images.pexels.com/photos/2872278/pexels-photo-2872278.jpeg?auto=compress&cs=tinysrgb&w=200",
      location: "Mysuru, KA",
      speciality: "Mango & jackfruit",
      rating: 4.9,
      stories: [
        "https://images.pexels.com/photos/972366/pexels-photo-972366.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/1367242/pexels-photo-1367242.jpeg?auto=compress&cs=tinysrgb&w=600",
      ],
    },
    {
      name: "Selvam",
      avatar: "https://images.pexels.com/photos/17329402/pexels-photo-17329402/free-photo-of-an-indian-farmer.jpeg?auto=compress&cs=tinysrgb&w=200",
      location: "Salem, TN",
      speciality: "Millets & pulses",
      rating: 4.7,
      stories: [
        "https://images.pexels.com/photos/375903/pexels-photo-375903.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/461430/pexels-photo-461430.jpeg?auto=compress&cs=tinysrgb&w=600",
      ],
    },
    {
      name: "Leela Devi",
      avatar: "https://images.pexels.com/photos/219692/pexels-photo-219692.jpeg?auto=compress&cs=tinysrgb&w=200",
      location: "Palakkad, KL",
      speciality: "Bananas",
      rating: 4.9,
      stories: [
        "https://images.pexels.com/photos/264537/pexels-photo-264537.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/1739018/pexels-photo-1739018.jpeg?auto=compress&cs=tinysrgb&w=600",
      ],
    },
    {
      name: "Arjun Singh",
      avatar: "https://images.pexels.com/photos/2948359/pexels-photo-2948359.jpeg?auto=compress&cs=tinysrgb&w=200",
      location: "Hassan, KA",
      speciality: "Dairy",
      rating: 4.6,
      stories: [
        "https://images.pexels.com/photos/4911702/pexels-photo-4911702.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/3256453/pexels-photo-3256453.jpeg?auto=compress&cs=tinysrgb&w=600",
      ],
    },
    {
      name: "Kavitha",
      avatar: "https://images.pexels.com/photos/53788/pexels-photo-53788.jpeg?auto=compress&cs=tinysrgb&w=200",
      location: "Madurai, TN",
      speciality: "Tomatoes",
      rating: 4.5,
      stories: [
        "https://images.pexels.com/photos/8390/food-wood-tomatoes.jpg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/533280/pexels-photo-533280.jpeg?auto=compress&cs=tinysrgb&w=600",
      ],
    },
    {
      name: "Naveen",
      avatar: "https://images.pexels.com/photos/2994253/pexels-photo-2994253.jpeg?auto=compress&cs=tinysrgb&w=200",
      location: "Chikkaballapur, KA",
      speciality: "Grapes",
      rating: 4.7,
      stories: [
        "https://images.pexels.com/photos/3625687/pexels-photo-3625687.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/708777/pexels-photo-708777.jpeg?auto=compress&cs=tinysrgb&w=600",
      ],
    },
    {
      name: "Anitha",
      avatar: "https://images.pexels.com/photos/3469091/pexels-photo-3469091.jpeg?auto=compress&cs=tinysrgb&w=200",
      location: "Erode, TN",
      speciality: "Turmeric & spices",
      rating: 4.8,
      stories: [
        "https://images.pexels.com/photos/4038802/pexels-photo-4038802.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/5946080/pexels-photo-5946080.jpeg?auto=compress&cs=tinysrgb&w=600",
      ],
    },
    {
      name: "Rahul Patil",
      avatar: "https://images.pexels.com/photos/2941098/pexels-photo-2941098.jpeg?auto=compress&cs=tinysrgb&w=200",
      location: "Belagavi, KA",
      speciality: "Sugarcane",
      rating: 4.4,
      stories: [
        "https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/2960976/pexels-photo-2960976.jpeg?auto=compress&cs=tinysrgb&w=600",
      ],
    },
    {
      name: "Saroja",
      avatar: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200",
      location: "Thanjavur, TN",
      speciality: "Rice",
      rating: 4.9,
      stories: [
        "https://images.pexels.com/photos/236048/pexels-photo-236048.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/357743/pexels-photo-357743.jpeg?auto=compress&cs=tinysrgb&w=600",
      ],
    },
  ];

  farmers.forEach((f, index) => {
    const card = document.createElement("article");
    card.className = "card ai-card";

    card.innerHTML = `
      <div class="farmer-card-header">
        <img src="${f.avatar}" alt="${f.name}" class="farmer-avatar" />
        <div>
          <div style="font-weight:600; font-size:0.95rem;">${f.name}</div>
          <div style="font-size:0.75rem; color:#666;">${f.location}</div>
        </div>
      </div>
      <div class="story-reel" data-index="${index}">
        <img src="${f.stories[0]}" alt="Story of ${f.name}" />
        <div class="story-indicators">
          ${f.stories
            .map((_, i) => `<span class="${i === 0 ? "active" : ""}"></span>`)
            .join("")}
        </div>
      </div>
      <div style="font-size:0.8rem;">
        <strong>Speciality:</strong> ${f.speciality}<br/>
        <strong>Rating:</strong> ⭐ ${f.rating}/5
      </div>
      <p style="font-size:0.8rem; margin-top:0.3rem;">
        ${f.name} supplies fresh ${f.speciality.toLowerCase()} to nearby households,
        focusing on sustainable practices and minimum chemical usage.
      </p>
    `;

    grid.appendChild(card);
  });

  // Simple auto-rotating story reels
  const reels = document.querySelectorAll(".story-reel");
  reels.forEach((reel) => {
    const idx = parseInt(reel.dataset.index, 10);
    const farmer = farmers[idx];
    let current = 0;

    setInterval(() => {
      current = (current + 1) % farmer.stories.length;
      const img = reel.querySelector("img");
      const dots = reel.querySelectorAll(".story-indicators span");
      img.src = farmer.stories[current];
      dots.forEach((d, i) => d.classList.toggle("active", i === current));
    }, 2500);
  });
});
