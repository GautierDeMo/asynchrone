const getCountryData = function (country) {

  // première requête
  const promise = fetch(`https://restcountries.com/v2/name/${country}`);
  console.log(promise);
  fetch(`https://restcountries.com/v2/name/${country}`)
  .then(response => {
    console.log(response);
    // le 'return' est indispensable dans un bloc de code de promesse pour bien retourner ce qu'on veut
    return response.json();
  })
  .then(([data]) => {
    console.log(data);
    renderCountry(data);
    if (!data.borders) throw new Error("Ce pays n'a pas de voisin");
    const paysVoisin = data.borders
    return fetch(`https://restcountries.com/v2/alpha/${paysVoisin}`);
  })

  // deuxième requête
  .then(response => response.json())
  .then(data => {
    renderCountry(data, 'neighbour')
    if (!data.borders) throw new Error("Ce pays n'a pas de voisin");
    const paysVoisin = data.borders
    return fetch(`https://restcountries.com/v2/alpha/${paysVoisin}`);
  })

  // troisième requête
  .then(response => response.json())
  .then(data => {
    renderCountry(data, 'neighbour')
    if (!data.borders) throw new Error("Ce pays n'a pas de voisin");
    const paysVoisin = data.borders
    return fetch(`https://restcountries.com/v2/alpha/${paysVoisin}`);
  })

  .catch(error => {
    renderError(error.message);
  })
};
