const { spawn, exec } = require('child_process');
const path = require('path');
const http = require('http');

console.clear();
console.log('\x1b[36m%s\x1b[0m', '========================================================================');
console.log('\x1b[1m\x1b[33m%s\x1b[0m', '      🚀 PORTAL HOJE EU VOU — COMPARTILHAMENTO ONLINE MOMENTÂNEO');
console.log('\x1b[36m%s\x1b[0m', '========================================================================');
console.log('\x1b[90m%s\x1b[0m', 'Verificando servidor local do portal...');

function checkServer(port, callback) {
  const req = http.get(`http://localhost:${port}/`, (res) => {
    callback(true);
  });
  req.on('error', () => {
    callback(false);
  });
  req.setTimeout(1500, () => {
    req.destroy();
    callback(false);
  });
}

function startViteServer(callback) {
  console.log('\x1b[33m%s\x1b[0m', 'Iniciando servidor Vite na porta 5173...');
  const vite = spawn('cmd.exe', ['/c', 'npx', 'vite', '--port', '5173'], {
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
        console.log('\x1b[31m%s\x1b[0m', 'Aviso: Aguardando inicialização do servidor...');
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
  } catch (err) {
    // ignore
  }
}

function startTunnel() {
  console.log('\x1b[33m%s\x1b[0m', 'Gerando túnel HTTPS seguro com Cloudflare...');

  const cloudflaredPath = path.join(__dirname, 'cloudflared.exe');
  const tunnel = spawn(cloudflaredPath, ['tunnel', '--url', 'http://localhost:5173'], {
    cwd: __dirname,
    stdio: ['ignore', 'pipe', 'pipe']
  });

  let publicUrl = null;

  function handleData(chunk) {
    const text = chunk.toString();
    const match = text.match(/https:\/\/[a-zA-Z0-9-]+\.trycloudflare\.com/);
    if (match && !publicUrl) {
      publicUrl = match[0];
      copyToClipboard(publicUrl);

      console.log('');
      console.log('\x1b[32m%s\x1b[0m', '========================================================================');
      console.log('\x1b[1m\x1b[32m%s\x1b[0m', '  🎉 SEU PORTAL ESTÁ ONLINE E PRONTO PARA COMPARTILHAMENTO!');
      console.log('\x1b[32m%s\x1b[0m', '========================================================================');
      console.log('');
      console.log('  🔗 \x1b[1m\x1b[33mLink Público Oficial:\x1b[0m');
      console.log('     \x1b[1m\x1b[36m\x1b[4m' + publicUrl + '\x1b[0m');
      console.log('');
      console.log('  📋 \x1b[1m\x1b[32mO LINK JÁ FOI COPIADO AUTOMATICAMENTE PARA SUA ÁREA DE TRANSFERÊNCIA!\x1b[0m');
      console.log('     Basta abrir o WhatsApp ou e-mail e colar (\x1b[1mCtrl + V\x1b[0m) para enviar aos colegas.');
      console.log('');
      console.log('  📱 \x1b[90mFunciona em qualquer smartphone, tablet ou computador pela internet.\x1b[0m');
      console.log('  🔒 \x1b[90mConexão criptografada HTTPS segura (Cloudflare).\x1b[0m');
      console.log('  ⏳ \x1b[90mO link continuará funcionando enquanto esta janela estiver aberta.\x1b[0m');
      console.log('');
      console.log('\x1b[36m%s\x1b[0m', '------------------------------------------------------------------------');
      console.log('\x1b[33m%s\x1b[0m', '  Pressione [Ctrl + C] nesta janela quando quiser encerrar o compartilhamento.');
      console.log('\x1b[36m%s\x1b[0m', '------------------------------------------------------------------------');

      // Open in default browser for immediate feedback
      exec(`start "" "${publicUrl}"`);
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
    console.log('\x1b[32m%s\x1b[0m', '✓ Servidor local já está ativo em http://localhost:5173');
    startTunnel();
  } else {
    startViteServer(() => {
      startTunnel();
    });
  }
});
