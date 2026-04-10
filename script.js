async function buscarClima() {
  
  const cidade = document.getElementById('cidade').value;
  const resultado = document.getElementById('resultado');

  resultado.innerHTML = 'Buscando...';

  try {
    
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cidade)}&count=1&language=pt`
    );
    const geoData = await geoRes.json();

    if (!geoData.results) {
      resultado.innerHTML = 'Cidade não encontrada.';
      return;
    }

    const { name, latitude, longitude, country_code } = geoData.results[0];

   
    const climaRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&timezone=auto`
    );
    const climaData = await climaRes.json();

    const temp = Math.round(climaData.current.temperature_2m);
    const umidade = climaData.current.relative_humidity_2m;
    const vento = Math.round(climaData.current.wind_speed_10m);

    
    resultado.innerHTML = `
      <h2>${name} (${country_code})</h2>
      <p class="temperatura">${temp}°C</p>
      <p class="info">Umidade: ${umidade}%</p>
      <p class="info">Vento: ${vento} km/h</p>
    `;

  } catch (erro) {
    resultado.innerHTML = 'Erro ao buscar dados. Tente novamente.';
    console.error(erro);
  }
}