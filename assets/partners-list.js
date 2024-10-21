let map;
let markers = [];
let AdvancedMarkerClass
const brasilCoordinates = { lat: -14.58226, lng: -55.51321 }
const mapDefaultZoom = 3.58


const hideAllHighlights = () => {
  const highlightsElements = document.querySelectorAll('.property.highlight')

  for (const element of highlightsElements) {
    element.classList.remove('highlight')
  }
}

const toggleHighlight = (markerView, position) => {
  if (markerView.content.classList.contains("highlight")) {
    hideAllHighlights();
    markerView.content.classList.remove("highlight");
    markerView.zIndex = null;
  } else {
    hideAllHighlights();
    if (position) {
      map.setCenter({ lat: position.lat, lng: position.lng })
      map.setZoom(16)
    }

    markerView.content.classList.add("highlight");
    markerView.zIndex = 1;
  }
}

const showOnMap = async (lat, lng) => {
  for (let i = 0; i < markers.length; i++) {
    markers[i].setMap(null);
  }

  const newMarker = await addMarker({ lat, lng })
  map.setCenter({ lat, lng })
  map.setZoom(16)

  toggleHighlight(newMarker)
  document.getElementById('map')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

const buildContent = (property) => {
  const content = document.createElement("div");

  content.classList.add("property");
  content.innerHTML = `
    <div class="icon">
        <svg xmlns="http://www.w3.org/2000/svg" width="26px" height="38px" viewBox="0 0 26 37" style="display: block; overflow: visible; grid-area: 1;"><g fill="none" fill-rule="evenodd" style="pointer-events: auto;"><path class="RIFJN-maps-pin-view-border" d="M13 0C5.8175 0 0 5.77328 0 12.9181C0 20.5733 5.59 23.444 9.55499 30.0784C12.09 34.3207 11.3425 37 13 37C14.7225 37 13.975 34.2569 16.445 30.1422C20.085 23.8586 26 20.6052 26 12.9181C26 5.77328 20.1825 0 13 0Z" fill="#C5221F"></path><path class="RIFvHW-maps-pin-view-background" fill="#EA4335" d="M13.0167 35C12.7836 35 12.7171 34.9346 12.3176 33.725C11.9848 32.6789 11.4854 31.0769 10.1873 29.1154C8.92233 27.1866 7.59085 25.6173 6.32594 24.1135C3.36339 20.5174 1 17.7057 1 12.6385C1.03329 6.19808 6.39251 1 13.0167 1C19.6408 1 25 6.23078 25 12.6385C25 17.7057 22.6699 20.55 19.6741 24.1462C18.4425 25.65 17.1443 27.2193 15.8793 29.1154C14.6144 31.0442 14.0818 32.6135 13.749 33.6596C13.3495 34.9346 13.2497 35 13.0167 35Z"></path><path class="KWCFZI-maps-pin-view-default-glyph" d="M13 18C15.7614 18 18 15.7614 18 13C18 10.2386 15.7614 8 13 8C10.2386 8 8 10.2386 8 13C8 15.7614 10.2386 18 13 18Z" fill="#B31412"></path></g></svg>
    </div>
    <div class="details">
      <div class="close"><button title="Fechar">+</button></div>
      <div class="name"><strong>${property.name}</strong></div>
      <div class="address">${property.address}</div>
      <div class="phone"><strong>Telefone: </strong>${property.phones}</div>
    </div>
  `;

  return content;
}

const addMarker = async (position) => {
  const chosenElement = document.querySelector(`[data-latitude="${position.lat}"][data-longitude="${position.lng}"]`);

  if (!chosenElement) return;
  if (!AdvancedMarkerClass) {
    const { AdvancedMarkerElement } = await google.maps.importLibrary("marker")
    AdvancedMarkerClass = AdvancedMarkerElement
  }

  const branchName = chosenElement.querySelector('.partners-list-left h3').textContent
  const branchAddress = chosenElement.querySelector('.partners-list-center>.address').innerHTML
  const branchPhones = chosenElement.querySelector('.partners-list-center>.phones').innerHTML

  const content = buildContent({
    name: branchName,
    address: branchAddress,
    phones: branchPhones
  })

  const newMarker = new AdvancedMarkerClass({ position, content, map });
  newMarker.addListener("click", () => toggleHighlight(newMarker, position))
  markers.push(newMarker);
  return newMarker;
}

const updateMapMarkers = () => {
  const mapElement = document.getElementById("map")
  if (!mapElement) return;

  const selectedState = document.getElementById("partners-list-state-selector").value;
  const partnersListItems = document.querySelectorAll('.partners-list li:not(.hide)');

  for (let i = 0; i < markers.length; i++) {
    markers[i].setMap(null);
  }

  const totalElement = document.querySelector('.partners-total .total-value');
  totalElement.innerHTML = partnersListItems.length

  partnersListItems.forEach((branchListItem, i) => {
    const lat = parseFloat(branchListItem.getAttribute('data-latitude'));
    const lng = parseFloat(branchListItem.getAttribute('data-longitude'));

    addMarker({ lat, lng })

    if (selectedState && (i === (partnersListItems.length - 1))) {
      map.setCenter({ lat, lng })
      map.setZoom(6)
    }
  });

  if (!selectedState) {
    map.setCenter(brasilCoordinates)
    map.setZoom(mapDefaultZoom)
  }
}

const initMap = async () => {
  const mapElement = document.getElementById("map");
  if (!mapElement) return

  const { Map } = await google.maps.importLibrary("maps");

  map = new Map(mapElement, {
    zoom: mapDefaultZoom,
    center: brasilCoordinates,
    mapId: '4504f8b37365c3d0',
  });

  const partnersListItems = document.querySelectorAll('.partners-list li');

  const totalElement = document.querySelector('.partners-total .total-value');
  totalElement.innerHTML = partnersListItems.length

  partnersListItems.forEach(branchListItem => {
    const lat = parseFloat(branchListItem.getAttribute('data-latitude'));
    const lng = parseFloat(branchListItem.getAttribute('data-longitude'));

    addMarker({ lat, lng })
  });
}

const handlePartnersStateSelector = () => {
  const selectedState = document.getElementById("partners-list-state-selector").value;
  const citySelectorElement = document.getElementById("partners-list-city-selector");

  const partnersListItems = document.querySelectorAll('.partners-list li');
  let cities = [];

  if (selectedState)
    citySelectorElement.removeAttribute("disabled")
  else
    citySelectorElement.disabled = true


  partnersListItems.forEach(item => {
    const state = item.getAttribute('data-state');

    if (!selectedState) {
      item.classList.remove('hide');
      return
    }

    if (state === selectedState) {
      item.classList.remove('hide');

      const city = item.getAttribute('data-city');
      cities.push(city);
    } else
      item.classList.add('hide');
  });

  citySelectorElement.innerHTML = `<option selected value="">Cidade</option>`
  citySelectorElement.value = ""
  const filteredCities = new Set([...cities.sort()])
  filteredCities.forEach(city => {
    citySelectorElement.innerHTML += `<option value="${city}">${city}</option>`
  });

  updateMapMarkers()
}

const handlePartnersCitySelector = () => {
  const selectedState = document.getElementById("partners-list-state-selector").value;
  const selectedCity = document.getElementById("partners-list-city-selector").value;

  const partnersListItems = document.querySelectorAll('.partners-list li');

  partnersListItems.forEach(item => {
    const city = item.getAttribute('data-city');
    const state = item.getAttribute('data-state');

    if (!selectedCity && selectedState && (state === selectedState)) {
      item.classList.remove('hide');
      return
    }

    if ((city === selectedCity) && (state === selectedState))
      item.classList.remove('hide');
    else
      item.classList.add('hide');
  });

  updateMapMarkers()
}

const verifyGoogle = () => {
  if (window?.google?.maps?.importLibrary) initMap()
  else setTimeout(verifyGoogle, 100);
}

verifyGoogle();