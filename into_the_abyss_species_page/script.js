const filterButtons = document.querySelectorAll('.filter');
const speciesCards = document.querySelectorAll('.species-card');
const searchInput = document.getElementById('searchInput');
const speciesCount = document.getElementById('speciesCount');
const emptyMessage = document.getElementById('emptyMessage');

let activeCategory = 'All';

function updateSpecies() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  speciesCards.forEach((card) => {
    const category = card.dataset.category;
    const name = card.dataset.name.toLowerCase();
    const matchesCategory = activeCategory === 'All' || category === activeCategory;
    const matchesSearch = name.includes(searchTerm);
    const showCard = matchesCategory && matchesSearch;

    card.hidden = !showCard;
    if (showCard) visibleCount++;
  });

  speciesCount.textContent = `${visibleCount} ${visibleCount === 1 ? 'species' : 'species'}`;
  emptyMessage.hidden = visibleCount !== 0;
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    activeCategory = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle('active', item === button));
    updateSpecies();
  });
});

searchInput.addEventListener('input', updateSpecies);
updateSpecies();
