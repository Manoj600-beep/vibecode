const fs = require('fs');
const path = require('path');

const replacements = {
  '#131921': '#0a140a',
  '#FF9900': '#dfff00',
  '#00A8E1': '#39ff14',
  '#232F3E': '#112211',
  'rgba(0, 168, 225': 'rgba(57, 255, 20'
};

function walkSync(currentDirPath, callback) {
  fs.readdirSync(currentDirPath).forEach(function (name) {
    var filePath = path.join(currentDirPath, name);
    var stat = fs.statSync(filePath);
    if (stat.isFile()) {
      callback(filePath, stat);
    } else if (stat.isDirectory()) {
      walkSync(filePath, callback);
    }
  });
}

walkSync('./src', function(filePath) {
  if (filePath.endsWith('.tsx') || filePath.endsWith('.css') || filePath.endsWith('.ts')) {
    let content = fs.readFileSync(filePath, 'utf8');
    let originalContent = content;
    for (const [key, value] of Object.entries(replacements)) {
      content = content.split(key).join(value);
    }
    if (content !== originalContent) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Updated ${filePath}`);
    }
  }
});
