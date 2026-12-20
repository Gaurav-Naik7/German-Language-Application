/* Regenerates js/data/pro_catalog.js from pro-content/.
   Run after adding or editing Pro content:   node scripts/build-pro-catalog.js
   (the tests fail if the catalog is out of date) */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { CATALOG, ROOT, buildCatalog } = require('./pro-content');

fs.writeFileSync(CATALOG, buildCatalog());
console.log('Wrote ' + path.relative(ROOT, CATALOG));
