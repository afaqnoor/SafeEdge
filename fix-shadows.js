const fs = require('fs');
const path = require('path');

const walk = (dir, callback) => {
  fs.readdirSync(dir).forEach(f => {
    const dirPath = path.join(dir, f);
    const isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walk(dirPath, callback) : callback(dirPath);
  });
};

walk('./src', (filePath) => {
  if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
    let content = fs.readFileSync(filePath, 'utf-8');
    let original = content;

    // Replace the old purple rgba(147,51,234, ...) with blue rgba(37,99,235, ...)
    content = content.replace(/147,51,234/g, '37,99,235');

    if (content !== original) {
      fs.writeFileSync(filePath, content);
      console.log(`Updated shadows in ${filePath}`);
    }
  }
});
