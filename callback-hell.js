const getCountryData = function(country) {
  
  // première requête
  const request1 = new XMLHttpRequest();
  request1.open('GET', `https://restcountries.com/v2/name/${country}`);
  request1.send();

  request1.addEventListener('load', function() {
    console.log(this.responseText);
    const [data1] = JSON.parse(this.responseText);
    console.log(data1);
    renderCountry(data1);

    const [paysVoisin1] = data1.borders;
    if (!paysVoisin1) return;

    // deuxième requête
    const request2 = new XMLHttpRequest();
    request2.open('GET', `https://restcountries.com/v2/alpha/${paysVoisin1}`);
    request2.send();
    request2.addEventListener('load', function() {
      const data2 = JSON.parse(this.responseText);
      console.log(data2);
      renderCountry(data2, 'neighbour');

      const [paysVoisin2] = data2.borders;
      if (!paysVoisin2) return;

      // troisième requête
      const request3 = new XMLHttpRequest();
      request3.open('GET', `https://restcountries.com/v2/alpha/${paysVoisin2}`);
      request3.send();
      request3.addEventListener('load', function() {
        const data3 = JSON.parse(this.responseText);
        console.log(data3);
        renderCountry(data3, 'neighbour');

        const [paysVoisin2] = data3.borders;
        if (!paysVoisin2) return;
      })
    })

  });
}
