const generations = [
  { name: "Lost Generation", start: 1883, end: 1900, icon: "fa-skull-crossbones" },
  { name: "The Greatest Generation", start: 1901, end: 1927, icon: "fa-trophy" },
  { name: "The Silent Generation", start: 1928, end: 1945, icon: "fa-volume-mute" },
  { name: "Baby Boomers", start: 1946, end: 1964, icon: "fa-peace" },
  { name: "Gen X", start: 1965, end: 1980, icon: "fa-compact-disc" },
  { name: "Millennials (Gen Y)", start: 1981, end: 1996, icon: "fa-laptop" },
  { name: "Zoomers (Gen Z)", start: 1997, end: 2012, icon: "fa-mobile-alt" },
  { name: "Gen Alpha", start: 2013, end: 2024, icon: "fa-baby" },
  { name: "Gen Beta", start: 2025, end: 2039, icon: "fa-rocket" },
  { name: "Gen Gamma", start: 2040, end: 2054, icon: "fa-atom" },
  { name: "Gen Delta", start: 2055, end: 2069, icon: "fa-dna" },
  { name: "Gen Epsilon", start: 2070, end: 2084, icon: "fa-robot" },
  { name: "Gen Zeta", start: 2085, end: 2099, icon: "fa-brain" },
  { name: "Gen Eta", start: 2100, end: 2114, icon: "fa-infinity" },
  { name: "Gen Theta", start: 2115, end: 2129, icon: "fa-globe" },
  { name: "Gen Iota", start: 2130, end: 2144, icon: "fa-star" },
  { name: "Gen Kappa", start: 2145, end: 2159, icon: "fa-meteor" }
];

function findGeneration() {
  const year = parseInt(document.getElementById('birthYear').value, 10);
  const resultDiv = document.getElementById('result');
  resultDiv.classList.remove('show');
  if (!year || year < 1883 || year > 2159) {
    resultDiv.innerHTML = `<span style="color:#fff;">Please enter a valid year between 1883 and 2159.</span>`;
    setTimeout(() => resultDiv.classList.add('show'), 10);
    return;
  }
  const gen = generations.find(g => year >= g.start && year <= g.end);
  if (gen) {
    resultDiv.innerHTML = `<i class="fas ${gen.icon}"></i><span>Generation: <b>${gen.name}</b></span>`;
  } else {
    resultDiv.innerHTML = `<span style="color:#fff;">Generation not found.</span>`;
  }
  setTimeout(() => resultDiv.classList.add('show'), 10);
}



// Set default to dark mode on load and update year
window.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('dark');
  document.getElementById('modeSwitch').checked = true;
  document.getElementById('modeLabel').textContent = 'Dark Mode';
  const yearEl = document.getElementById('yearAutoUpdate');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

document.getElementById('modeSwitch').addEventListener('change', function() {
  document.body.classList.toggle('dark');
  document.getElementById('modeLabel').textContent = document.body.classList.contains('dark') ? 'Dark Mode' : 'Light Mode';
});

document.getElementById('birthYear').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') findGeneration();
});
