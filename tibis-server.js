const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 7777;
const gameFile = fs.readFileSync(path.join(__dirname, 'tibis-epic-game.html'), 'utf-8');

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.writeHead(200);
  res.end(gameFile);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('\n╔═══════════════════════════════════════════╗');
  console.log('║   ⚔️  TIBIS EPIC - ADVANCED MMORPG  ⚔️   ║');
  console.log('╚═══════════════════════════════════════════╝\n');
  console.log(`🎮 Jogo rodando: http://localhost:${PORT}`);
  console.log(`📱 De outro celular: http://<seu-ip>:${PORT}\n`);
  console.log('Pressione Ctrl+C para parar\n');
});
