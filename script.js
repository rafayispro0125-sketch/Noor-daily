// All duas data
const duasData = [
  {
    title: "Dua when in Difficulty",
    arabic: "رَبِّ لَا تَذَرْنِي فَرْدًا وَأَنتَ خَيْرُ الْوَارِثِينَ",
    translation: ""My Lord, do not leave me alone [with no heir], while You are the best of inheritors."",
    note: "A powerful supplication to ask Allah for support when you feel burdened or alone."
  },
  {
    title: "Dua for Guidance",
    arabic: "رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً",
    translation: ""Our Lord, grant us mercy from Yourself."",
    note: "A simple, uplifting dua for seeking Allah's help and mercy in every step."
  },
  {
    title: "Dua for Ease",
    arabic: "رَبِّ اشْرَحْ لِي صَدْرِي",
    translation: ""My Lord, expand for me my chest."",
    note: "Use this supplication when you need inner calm, patience, and clarity."
  },
  {
    title: "Dua for Mercy",
    arabic: "رَبِّ اغْفِرْ لِي وَارْحَمْنِي",
    translation: ""My Lord, forgive me and have mercy on me."",
    note: "A heartfelt plea to ask Allah for forgiveness and kindness in your life."
  }
];

// All hadiths data
const hadithsData = [
  {
    title: "Patience",
    translation: ""The most beloved deeds to Allah are those which are continuous, even if few."",
    note: "This hadith teaches steady patience and consistency in faith, even through small acts.",
    source: "— Sahih Muslim"
  },
  {
    title: "Compassion",
    translation: ""Whoever is not merciful to others will not be treated mercifully."",
    note: "A gentle reminder that mercy is central to good character and how we treat others.",
    source: "— Sahih al-Bukhari"
  },
  {
    title: "Character",
    translation: ""The best of you are those who have the best manners and character."",
    note: "This hadith highlights the importance of behavior, kindness, and sincerity in Islam.",
    source: "— Prophet Muhammad ﷺ"
  },
  {
    title: "Knowledge",
    translation: ""Seek knowledge from the cradle to the grave."",
    note: "A powerful encouragement to keep learning throughout life and value knowledge.",
    source: "— Hadith Hasan"
  }
];

let currentDuaIndex = 0;
let currentHadithIndex = 0;

// Function to update dua display
function updateDuaDisplay() {
  const dua = duasData[currentDuaIndex];
  const duasSection = document.querySelector('#duas .section-heading');
  
  // Update section description
  const descP = duasSection.querySelector('p:last-of-type');
  if (descP) {
    descP.textContent = `Currently showing: ${dua.title}`;
  }
  
  // Update accordion display
  const duaAccordion = document.querySelector('#duas .accordion');
  duaAccordion.innerHTML = `
    <div class="accordion-item active">
      <button class="accordion-header">
        <span>${dua.title}</span>
        <span class="toggle-icon">+</span>
      </button>
      <div class="accordion-content">
        <article class="card">
          <h3>${dua.title}</h3>
          <p class="arabic">${dua.arabic}</p>
          <p class="translation">${dua.translation}</p>
          <p class="note">${dua.note}</p>
        </article>
      </div>
    </div>
  `;
  
  // Re-attach click handler
  attachAccordionHandlers();
}

// Function to update hadith display
function updateHadithDisplay() {
  const hadith = hadithsData[currentHadithIndex];
  const hadithSection = document.querySelector('#hadith .section-heading');
  
  // Update section description
  const descP = hadithSection.querySelector('p:last-of-type');
  if (descP) {
    descP.textContent = `Currently showing: Lesson on ${hadith.title}`;
  }
  
  // Update accordion display
  const hadithAccordion = document.querySelector('#hadith .accordion');
  hadithAccordion.innerHTML = `
    <div class="accordion-item active">
      <button class="accordion-header">
        <span>${hadith.title}</span>
        <span class="toggle-icon">+</span>
      </button>
      <div class="accordion-content">
        <article class="card">
          <h3>${hadith.title}</h3>
          <p class="translation">${hadith.translation}</p>
          <p class="note">${hadith.note}</p>
          <p class="note">${hadith.source}</p>
        </article>
      </div>
    </div>
  `;
  
  // Re-attach click handler
  attachAccordionHandlers();
}

// Function to attach accordion click handlers
function attachAccordionHandlers() {
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.onclick = () => {
      const item = header.parentElement;
      const isActive = item.classList.contains('active');
      
      const accordion = item.parentElement;
      accordion.querySelectorAll('.accordion-item').forEach(i => {
        i.classList.remove('active');
      });
      
      if (!isActive) {
        item.classList.add('active');
      }
    };
  });
}

// Initialize display
updateDuaDisplay();
updateHadithDisplay();

// Rotate duas every 15 minutes (900000 ms)
setInterval(() => {
  currentDuaIndex = (currentDuaIndex + 1) % duasData.length;
  updateDuaDisplay();
}, 900000);

// Rotate hadiths every 15 minutes (900000 ms)
setInterval(() => {
  currentHadithIndex = (currentHadithIndex + 1) % hadithsData.length;
  updateHadithDisplay();
}, 900000);


