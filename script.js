const internships = [
  { id: 1, title: "Frontend Developer Intern", company: "TechCorp", domain: "Engineering", location: "Remote" },
  { id: 2, title: "UI/UX Design Intern", company: "CreativeStudio", domain: "Design", location: "New York, NY" },
  { id: 3, title: "Digital Marketing Intern", company: "GrowthAgency", domain: "Marketing", location: "Remote" },
  { id: 4, title: "Backend Java Intern", company: "DataSystems", domain: "Engineering", location: "Austin, TX" },
  { id: 5, title: "Product Design Intern", company: "InnovateLabs", domain: "Design", location: "Remote" }
];

const container = document.getElementById("listings-container");
const searchInput = document.getElementById("search-input");
const domainSelect = document.getElementById("domain-select");
const emptyState = document.getElementById("empty-state");

function renderListings(data) {
  container.innerHTML = "";

  if (data.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }
  
  emptyState.classList.add("hidden");

  data.forEach(item => {
    const card = document.createElement("article");
    card.className = "card";
    card.setAttribute("tabindex", "0");

    card.innerHTML = `
      <div>
        <h2>${item.title}</h2>
        <p class="company">${item.company}</p>
        <p>📍 ${item.location}</p>
      </div>
      <span class="domain-tag">${item.domain}</span>
    `;

    container.appendChild(card);
  });
}

function filterListings() {
  const searchTerm = searchInput.value.toLowerCase().trim();
  const selectedDomain = domainSelect.value;

  const filtered = internships.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm) || 
                          item.company.toLowerCase().includes(searchTerm);
    const matchesDomain = selectedDomain === "all" || item.domain === selectedDomain;

    return matchesSearch && matchesDomain;
  });

  renderListings(filtered);
}

searchInput.addEventListener("input", filterListings);
domainSelect.addEventListener("change", filterListings);

renderListings(internships);