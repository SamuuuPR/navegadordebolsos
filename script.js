const tiposBolsos = [
  "Bolso de mano",
  "Bolso cruzado",
  "Bolso mochila",
  "Bolso tote",
  "Bolso clutch",
  "Bolso bandolera",
  "Bolso hobo",
  "Bolso shopper",
  "Bolso baguette"
];

const searchBar = document.getElementById('searchBar');
const suggestions = document.getElementById('suggestions');

searchBar.addEventListener('input', function() {
  const searchValue = this.value.trim().toLowerCase();
  suggestions.innerHTML = '';

  if (searchValue.length === 0) {
    suggestions.style.display = 'none';
    return;
  }

  // Filtra por coincidencia parcial o si escriben "bolso"
  const filtrados = tiposBolsos.filter(bolso =>
    bolso.toLowerCase().includes(searchValue) ||
    (searchValue === 'bolso' && bolso.toLowerCase().includes('bolso'))
  );

  if (filtrados.length > 0) {
    filtrados.forEach(bolso => {
      const li = document.createElement('li');
      li.textContent = bolso;
      li.onclick = () => {
        searchBar.value = bolso;
        suggestions.innerHTML = '';
        suggestions.style.display = 'none';
      };
      suggestions.appendChild(li);
    });
    suggestions.style.display = 'block';
  } else {
    suggestions.style.display = 'none';
  }
});