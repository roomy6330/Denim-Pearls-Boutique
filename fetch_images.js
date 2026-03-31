const https = require('https');

const urls = [
  'https://ibb.co/JRrMXNCr',
  'https://ibb.co/JRxDGGXr',
  'https://ibb.co/zhpPvMdZ',
  'https://ibb.co/yBkHQ77x',
  'https://ibb.co/v6Dy7B8g',
  'https://ibb.co/SwBdFXkb'
];

async function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

async function main() {
  for (const url of urls) {
    const html = await fetchUrl(url);
    const match = html.match(/<meta property="og:image" content="([^"]+)"/);
    if (match) {
      console.log(match[1]);
    } else {
      console.log('Not found for', url);
    }
  }
}

main();
