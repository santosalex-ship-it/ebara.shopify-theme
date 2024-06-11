const handleRepresentativesStateSelector = () => {
  const selectedState = document.getElementById("representatives-state-selector").value;

  const representativesListItems = document.querySelectorAll('.representatives-list li');

  representativesListItems.forEach(item => {
    const states = item.getAttribute('data-state').split(',');

    if (!selectedState) {
      item.classList.remove('hide');
      return
    }

    if (states.includes(selectedState))
      item.classList.remove('hide');
    else
      item.classList.add('hide');
  });
}