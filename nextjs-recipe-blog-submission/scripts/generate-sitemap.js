
const fs = require('fs');
const recipes = require('../data/recipes.json');

const locales = ['en','es','fr'];

let urls = '';

locales.forEach(l => {
  urls += `<url><loc>http://localhost:3000/${l}</loc></url>`;
  urls += `<url><loc>http://localhost:3000/${l}/recipes</loc></url>`;

  recipes.forEach(r => {
    urls += `<url><loc>http://localhost:3000/${l}/recipes/${r.slug}</loc></url>`;
  });
});

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

fs.writeFileSync('./public/sitemap.xml', xml);
console.log("Sitemap generated");
