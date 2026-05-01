// Sidebar Navigation Logic
const menuBtn = document.getElementById('menuBtn');
const closeBtn = document.getElementById('closeBtn');
const sideNav = document.getElementById('sideNav');
const overlay = document.getElementById('overlay');

function toggleNav() {
  sideNav.classList.toggle('active');
  overlay.classList.toggle('active');
}

menuBtn.addEventListener('click', toggleNav);
closeBtn.addEventListener('click', toggleNav);
overlay.addEventListener('click', toggleNav);

// Smooth scrolling for nav links
document.querySelectorAll('.nav-links a').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    if(this.getAttribute('href').startsWith('#')) {
      e.preventDefault();
      toggleNav();
      
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if(targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop,
          behavior: 'smooth'
        });
      }
    }
  });
});

// Quiz Logic
const userPreferences = {
  category: '',
  budget: '',
  usage: '',
  priority: ''
};

// Mock Product Database
const productDatabase = [
  {
    id: 1,
    name: "Nebula Phone Pro",
    category: "Mobile",
    budget: "Premium",
    usage: "Gaming",
    priority: "Speed",
    price: "$1,499",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351cb31b?q=80&w=2000&auto=format&fit=crop",
    features: ["Liquid Cooling System", "144Hz AMOLED Display", "Hyper-Fast Neural Chip"]
  },
  {
    id: 2,
    name: "AeroPad Lite",
    category: "Mobile",
    budget: "Medium",
    usage: "Work",
    priority: "Battery",
    price: "$699",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=2080&auto=format&fit=crop",
    features: ["48-Hour Battery", "Ultra-thin Profile", "AI Productivity Assistant"]
  },
  {
    id: 3,
    name: "QuantumBook Elite",
    category: "Laptop",
    budget: "Premium",
    usage: "Work",
    priority: "Speed",
    price: "$2,899",
    image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=2070&auto=format&fit=crop",
    features: ["Quantum Core i9", "Holographic Keyboard", "Zero-Gravity Hinge"]
  },
  {
    id: 4,
    name: "Stellar Play",
    category: "Laptop",
    budget: "Premium",
    usage: "Gaming",
    priority: "Speed",
    price: "$2,199",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=2068&auto=format&fit=crop",
    features: ["Dual RTX Neural GPUs", "Vapor Chamber Cooling", "Mechanical Keys"]
  },
  {
    id: 5,
    name: "Pulse Pods x2",
    category: "Accessories",
    budget: "Low",
    usage: "Entertainment",
    priority: "Battery",
    price: "$149",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=1932&auto=format&fit=crop",
    features: ["Noise Cancellation 2.0", "30-Day Standby", "Comfort Fit"]
  },
  {
    id: 6,
    name: "Aura Watch v2",
    category: "Smart Devices",
    budget: "Medium",
    usage: "Work",
    priority: "Speed",
    price: "$399",
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=1964&auto=format&fit=crop",
    features: ["Holographic UI Projection", "Bio-Metric Health Sync", "Indestructible Casing"]
  }
];

function startQuiz() {
  document.getElementById('recommendations').classList.remove('active');
  document.getElementById('step1').classList.add('active');
  for(let i=2; i<=4; i++) {
    document.getElementById('step'+i).classList.remove('active');
  }
  document.getElementById('stepLoading').classList.remove('active');
  
  // Smooth scroll to quiz
  document.getElementById('quiz').scrollIntoView({ behavior: 'smooth' });
}

function selectOption(key, value, nextStep) {
  // Store preference
  userPreferences[key] = value;
  
  // Remove selected class from siblings and add to clicked
  const currentStepElement = event.currentTarget.parentElement;
  currentStepElement.querySelectorAll('.option-card').forEach(card => card.classList.remove('selected'));
  event.currentTarget.classList.add('selected');

  // Small delay for UX
  setTimeout(() => {
    // Hide current step
    event.currentTarget.closest('.quiz-step').classList.remove('active');
    
    if (nextStep === 'finish') {
      showLoading();
    } else {
      // Show next step
      document.getElementById('step' + nextStep).classList.add('active');
    }
  }, 400);
}

function showLoading() {
  document.getElementById('stepLoading').classList.add('active');
  
  setTimeout(() => {
    document.getElementById('stepLoading').classList.remove('active');
    generateRecommendations();
  }, 2000);
}

function generateRecommendations() {
  const recommendationsSection = document.getElementById('recommendations');
  const productsGrid = document.getElementById('recommendedProducts');
  
  // Simple matching logic
  // First try to match Category AND (Budget OR Usage)
  let matchedProducts = productDatabase.filter(p => 
    p.category === userPreferences.category && 
    (p.budget === userPreferences.budget || p.usage === userPreferences.usage)
  );
  
  // Fallback if no strict match
  if (matchedProducts.length === 0) {
    matchedProducts = productDatabase.filter(p => p.category === userPreferences.category);
  }
  
  // Extreme fallback
  if (matchedProducts.length === 0) {
    matchedProducts = [productDatabase[0], productDatabase[2]];
  }

  // Generate HTML
  productsGrid.innerHTML = '';
  
  matchedProducts.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    let featuresHTML = product.features.map(f => `<li>${f}</li>`).join('');
    
    card.innerHTML = `
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <ul class="features-list">
          ${featuresHTML}
        </ul>
        <div class="product-footer">
          <span class="price">${product.price}</span>
          <div class="actions">
            <button class="icon-btn" title="Add to Wishlist" onclick="toggleHeart(this)"><i class="fa-regular fa-heart"></i></button>
            <button class="btn-secondary">Add to Cart</button>
          </div>
        </div>
      </div>
    `;
    productsGrid.appendChild(card);
  });
  
  // Show section and scroll
  recommendationsSection.classList.add('active');
  recommendationsSection.scrollIntoView({ behavior: 'smooth' });
}

function resetQuiz() {
  startQuiz();
}

// Interactive Wishlist Heart
function toggleHeart(button) {
  const icon = button.querySelector('i');
  if (icon.classList.contains('fa-regular')) {
    icon.classList.remove('fa-regular');
    icon.classList.add('fa-solid');
    icon.style.color = 'var(--neon-purple)';
  } else {
    icon.classList.remove('fa-solid');
    icon.classList.add('fa-regular');
    icon.style.color = 'white';
  }
}
