// Panel Navigation System
const panels = {
  status: document.getElementById('statusPanel'),
  skills: document.getElementById('skillsPanel'),
  missions: document.getElementById('missionsPanel'),
  nutrition: document.getElementById('nutritionPanel'),
  sleep: document.getElementById('sleepPanel'),
  skincare: document.getElementById('skincarePanel'),
  achievements: document.getElementById('achievementsPanel')
};

const menuBtns = {
  status: document.getElementById('statusBtn'),
  skills: document.getElementById('skillsBtn'),
  missions: document.getElementById('missionsBtn'),
  nutrition: document.getElementById('nutritionBtn'),
  sleep: document.getElementById('sleepBtn'),
  skincare: document.getElementById('skincareBtn'),
  achievements: document.getElementById('achievementsBtn')
};

export function initializePanelNavigation() {
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const systemMenu = document.getElementById('systemMenu');
  
  // Hamburger menu toggle
  hamburgerBtn.addEventListener('click', () => {
    hamburgerBtn.classList.toggle('active');
    systemMenu.classList.toggle('active');
  });
  
  Object.keys(menuBtns).forEach(key => {
    menuBtns[key].addEventListener('click', () => {
      Object.values(panels).forEach(p => p.classList.remove('active'));
      Object.values(menuBtns).forEach(b => b.classList.remove('active'));
      panels[key].classList.add('active');
      menuBtns[key].classList.add('active');
      
      // Close mobile menu after selection
      if (window.innerWidth <= 768) {
        hamburgerBtn.classList.remove('active');
        systemMenu.classList.remove('active');
      }
    });
  });

  menuBtns.status.classList.add('active');
}