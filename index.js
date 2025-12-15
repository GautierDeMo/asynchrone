const countriesContainer = document.querySelector('.countries');

const renderCountry = function(data, className = 'country') {
  const countryCard = `
    <article class="${className}">
      <img class="country__img" src="${data.flag}" />
      <div class="country__data">
        <h3 class="country__name">COUNTRY ${data.name}</h3>
        <h4 class="country__region">REGION${data.region}</h4>
        <p class="country__row"><span>👫 ${(data.population / 1000000).toFixed(2)}M</span>people</p>
        <p class="country__row"><span>🗣️ ${data.languages[0].name}</span>LANG</p>
        <p class="country__row"><span>💰 ${data.currencies[0].name}</span>CUR</p>
      </div>
    </article>
  `;
  console.log(countryCard);
  console.log(countriesContainer);
  countriesContainer.insertAdjacentHTML('beforeend', countryCard);
  countriesContainer.style.opacity = 1;
}

const renderError = function (msg) {
  countriesContainer.insertAdjacentText('beforeend', msg);
  countriesContainer.style.opacity = 1;
}

const getCountryData = async function (country) {
  try {

    // première requête
    const response1 = await fetch(`https://restcountries.com/v2/name/${country}`);
    const [data1] = await response1.json();
    renderCountry(data1);
    if(!data1.borders) throw new Error("Ce pays n'a pas de voisin");
    const [paysVoisin1] = data1.borders;

    // deuxième requête
    const response2 = await fetch(`https://restcountries.com/v2/alpha/${paysVoisin1}`);
    const data2 = await response2.json();
    renderCountry(data2, 'neighbour');
    if(!data2.borders) throw new Error("Ce pays n'a pas de voisin");
    const [paysVoisin2] = data2.borders;

    // troisième requête
    const response3 = await fetch(`https://restcountries.com/v2/alpha/${paysVoisin2}`);
    const data3 = await response3.json();
    renderCountry(data3, 'neighbour');
    if(!data3.borders) throw new Error("Ce pays n'a pas de voisin");
    const [paysVoisin3] = data3.borders;
  } catch (error) {
    renderError(error);
  }
};

const getJson = async function(url) {
  return fetch(url).then(response => response.json());
}

const get3countries = async function (c1, c2, c3) {
  try {
    const [[data1], [data2], [data3]] = await Promise.all([
      getJson(`https://restcountries.com/v2/name/${c1}`),
      getJson(`https://restcountries.com/v2/name/${c2}`),
      getJson(`https://restcountries.com/v2/name/${c3}`)
    ])

    renderCountry(data1);
    renderCountry(data2);
    renderCountry(data3);
  } catch (error) {
    renderError(error.message);
  }
}

getCountryData('belgium');
// get3countries('belgium', 'italy', 'canada');
