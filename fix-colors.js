const fs = require('fs');
const path = require('path');

const walk = (dir, callback) => {
  fs.readdirSync(dir).forEach(f => {
    const dirPath = path.join(dir, f);
    const isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walk(dirPath, callback) : callback(dirPath);
  });
};

walk('./src/app', (filePath) => {
  if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
    let content = fs.readFileSync(filePath, 'utf-8');
    let original = content;

    // Replace text-gray-* with text-foreground/*
    content = content.replace(/text-gray-200/g, 'text-foreground/90');
    content = content.replace(/text-gray-300/g, 'text-foreground/80');
    content = content.replace(/text-gray-400/g, 'text-foreground/70');
    content = content.replace(/text-gray-500/g, 'text-foreground/60');
    
    // Replace specific text-white/50 cases
    content = content.replace(/text-white\/50/g, 'text-foreground/50');
    
    // Selectively replace text-white that are not part of bg-primary or bg-blue or things like that
    // E.g. `text-white font-bold mb-3`
    // It's safer to just replace all `text-white` but wait, `bg-primary text-white` is everywhere.
    // Let's replace specifically the ones we know from grep:
    content = content.replace(/text-white mb-2/g, 'text-foreground mb-2');
    content = content.replace(/text-white mb-3/g, 'text-foreground mb-3');
    content = content.replace(/font-bold text-white/g, 'font-bold text-foreground');
    content = content.replace(/text-white font-medium/g, 'text-foreground font-medium');

    if (content !== original) {
      fs.writeFileSync(filePath, content);
      console.log(`Updated ${filePath}`);
    }
  }
});
