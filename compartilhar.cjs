const { spawn, exec } = require('child_process');
const path = require('path');
const http = require('http');
const os = require('os');

console.clear();
console.log('\x1b[36m%s\x1b[0m', '========================================================================');
console.log('\x1b[1m\x1b[33m%s\x1b[0m', '     🚀 PORTAL HOJE EU VOU — COMPARTILHAMENTO ONLINE MOMENTÂNEO');
console.log('\x1b[36m%s\x1b[0m', '========================================================================');
console.log('\x1b[90m%s\x1b[0m', 'Verificando status do servidor e integridade dos dados...');

function getLocalIp() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const net of interfaces[name]) {
      if (net.family === 'IPv4' && !net.internal) {
        return net.address;
      }
    }
  }
  return 'localhost';
}

function checkServer(port, callback) {
  const req = http.get(`http://localhost:${port}/`, (res) => {
    callback(true);
  });
  req.on('error', () => {
    callback(false);
  });
  req.setTimeout(2000, () => {
    req.destroy();
    callback(false);
  });
}

function startViteServer(callback) {
  console.log('\x1b[33m%s\x1b[0m', 'Iniciando servidor Vite com suporte a túnel e API de persistência...');
  const vite = spawn('cmd.exe', ['/c', 'npx', 'vite', '--port', '5173', '--host'], {
    cwd: __dirname,
    stdio: 'ignore',
    detached: true
  });
  vite.unref();

  let attempts = 0;
  const interval = setInterval(() => {
    attempts++;
    checkServer(5173, (running) => {
      if (running) {
        clearInterval(interval);
        console.log('\x1b[32m%s\x1b[0m', '✓ Servidor local ativo em http://localhost:5173');
        callback();
      } else if (attempts >= 15) {
        clearInterval(interval);
        console.log('\x1b[33m%s\x1b[0m', 'Iniciando túnel diretamente...');
        callback();
      }
    });
  }, 1000);
}

function copyToClipboard(text) {
  try {
    const proc = spawn('clip');
    proc.stdin.write(text);
    proc.stdin.end();
  } catch (err) {}
}

function startTunnel() {
  console.log('\x1b[33m%s\x1b[0m', 'Gerando túnel HTTPS seguro com Cloudflare...');

  const cloudflaredPath = path.join(__dirname, 'cloudflared.exe');
  
  // --http-host-header localhost:5173 garante que o Vite nunca rejeite o tráfego do túnel
  const tunnel = spawn(
    cloudflaredPath,
    ['tunnel', '--url', 'http://localhost:5173', '--http-host-header', 'localhost:5173'],
    {
      cwd: __dirname,
      stdio: ['ignore', 'pipe', 'pipe']
    }
  );

  let publicUrl = null;
  const localIp = getLocalIp();

  function handleData(chunk) {
    const text = chunk.toString();
    const match = text.match(/https:\/\/[a-zA-Z0-9-]+\.trycloudflare\.com/);
    if (match && !publicUrl) {
      publicUrl = match[0];
      copyToClipboard(publicUrl);

      console.clear();
      console.log('\x1b[32m%s\x1b[0m', '========================================================================');
      console.log('\x1b[1m\x1b[32m%s\x1b[0m', '  🎉 SEU PORTAL ESTÁ ONLINE E PRONTO PARA APROVAÇÃO!');
      console.log('\x1b[32m%s\x1b[0m', '========================================================================');
      console.log('');
      console.log('  🔗 \x1b[1m\x1b[33mLink Público (Para qualquer colega pela internet):\x1b[0m');
      console.log('     👉 \x1b[1m\x1b[36m\x1b[4m' + publicUrl + '\x1b[0m 👈');
      console.log('');
      console.log('  📋 \x1b[1m\x1b[32mO LINK ACIMA JÁ FOI COPIADO PARA SUA ÁREA DE TRANSFERÊNCIA (Ctrl + V)!\x1b[0m');
      console.log('     Basta abrir o WhatsApp ou e-mail e colar para enviar aos colegas.');
      console.log('');
      console.log('  📶 \x1b[90mLink alternativo para quem estiver no mesmo Wi-Fi:\x1b[0m');
      console.log('     http://' + localIp + ':5173');
      console.log('');
      console.log('  💾 \x1b[32mPERSISTÊNCIA TOTAL ATIVA:\x1b[0m');
      console.log('     Todas as edições feitas no painel /admin (banners, clientes, vídeos)');
      console.log('     ficam salvas em disco no servidor e aparecem automaticamente para todos!');
      console.log('');
      console.log('  🔒 \x1b[90mConexão criptografada HTTPS segura (Cloudflare).\x1b[0m');
      console.log('  ⏳ \x1b[90mO link continuará funcionando enquanto esta janela estiver aberta.\x1b[0m');
      console.log('');
      console.log('\x1b[36m%s\x1b[0m', '------------------------------------------------------------------------');
      console.log('\x1b[33m%s\x1b[0m', '  Pressione [Ctrl + C] nesta janela quando quiser encerrar o compartilhamento.');
      console.log('\x1b[36m%s\x1b[0m', '------------------------------------------------------------------------');

      // Abre no navegador padrão
      try {
        exec(`start "" "${publicUrl}"`);
      } catch (e) {}
    }
  }

  tunnel.stdout.on('data', handleData);
  tunnel.stderr.on('data', handleData);

  tunnel.on('close', (code) => {
    console.log('\nCompartilhamento online encerrado.');
    process.exit(0);
  });

  process.on('SIGINT', () => {
    console.log('\nFinalizando túnel...');
    tunnel.kill();
    process.exit(0);
  });
}

checkServer(5173, (running) => {
  if (running) {
    console.log('\x1b[32m%s\x1b[0m', '✓ Servidor local ativo em http://localhost:5173');
    startTunnel();
  } else {
    startViteServer(() => {
      startTunnel();
    });
  }
});
