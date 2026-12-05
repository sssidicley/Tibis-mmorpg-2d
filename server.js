const http = require('http');
const fs = require('fs');
const path = require('path');
const PORT = process.env.PORT || 7777;

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  
  let url = req.url === '/' ? '/game.html' : req.url;
  let file = path.join(__dirname, url);
  
  fs.readFile(file, (err, data) => {
    if (err) {
      fs.readFile(path.join(__dirname, 'game.html'), (e, d) => {
        res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
        res.end(d);
      });
    } else {
      const ext = path.extname(file);
      let type = 'text/html; charset=utf-8';
      if (ext === '.js') type = 'application/javascript';
      if (ext === '.css') type = 'text/css';
      
      res.writeHead(200, {'Content-Type': type});
      res.end(data);
    }
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('\n╔════════════════════════════════════════╗');
  console.log('║   ⚔️ TIBIS EPIC - ADVANCED MMORPG ⚔️  ║');
  console.log('╚════════════════════════════════════════╝\n');
  console.log(`🎮 Jogo rodando: http://localhost:${PORT}`);
  console.log(`🌐 De outro dispositivo: http://<seu-ip>:${PORT}\n`);
});
