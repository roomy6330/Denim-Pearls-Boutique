const urls = [
  'https://ibb.co/JRrMXNCr',
  'https://ibb.co/JRxDGGXr',
  'https://ibb.co/zhpPvMdZ',
  'https://ibb.co/yBkHQ77x',
  'https://ibb.co/v6Dy7B8g',
  'https://ibb.co/SwBdFXkb'
];

async function main() {
  for (const url of urls) {
    const res = await fetch(url);
    const html = await res.text();
    const match = html.match(/<meta property="og:image" content="([^"]+)"/);
    if (match) {
      console.log(match[1]);
    } else {
      console.log('Not found for', url);
    }
  }
}

main();
