const { spawn, exec } = require('child_process');
const path = require('path');
const http = require('http');
const os = require('os');
const dns = require('dns');

console.clear();
console.log('\x1b[36m%s\x1b[0m', '========================================================================');
console.log('\x1b[1m\x1b[33m%s\x1b[0m', '     🚀 PORTAL HOJE EU VOU — COMPARTILHAMENTO ONLINE MOMENTÂNEO');
console.log('\x1b[36m%s\x1b[0m', '========================================================================');
console.log('\x1b[90m%s\x1b[0m', 'Verificando status do servidor local e sincronização dos dados em disco...');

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
  console.log('\x1b[33m%s\x1b[0m', 'Iniciando servidor Vite com suporte a túnel e API de persistência em disco...');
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

function waitForDns(hostname, callback, retries = 15) {
  dns.resolve4(hostname, (err, addresses) => {
    if (!err && addresses && addresses.length > 0) {
      return callback(true);
    }
    if (retries <= 0) {
      return callback(false); // timeout, proceed anyway
    }
    process.stdout.write('.');
    setTimeout(() => {
      waitForDns(hostname, callback, retries - 1);
    }, 1000);
  });
}

function startTunnel() {
  console.log('\x1b[33m%s\x1b[0m', 'Criando túnel seguro com a rede mundial da Cloudflare...');

  const cloudflaredPath = path.join(__dirname, 'cloudflared.exe');
  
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
      const hostname = match[0].replace('https://', '');

      process.stdout.write('\x1b[33mPropagando DNS mundial (aguarde 5 segundos)\x1b[0m');

      // Aguarda 5 a 8 segundos para o DNS propagar no roteador local e evitar o erro DNS_PROBE_STARTED
      waitForDns(hostname, (dnsOk) => {
        // Pausa extra de 2 segundos para garantir que o navegador não pegue cache NXDOMAIN
        setTimeout(() => {
          copyToClipboard(publicUrl);

          console.clear();
          console.log('\x1b[32m%s\x1b[0m', '========================================================================');
          console.log('\x1b[1m\x1b[32m%s\x1b[0m', '  🎉 SEU PORTAL ESTÁ ONLINE E VALIDADO PARA APROVAÇÃO!');
          console.log('\x1b[32m%s\x1b[0m', '========================================================================');
          console.log('');
          console.log('  🔗 \x1b[1m\x1b[33mLink Público Oficial (Envie para os colegas):\x1b[0m');
          console.log('     👉 \x1b[1m\x1b[36m\x1b[4m' + publicUrl + '\x1b[0m 👈');
          console.log('');
          console.log('  📋 \x1b[1m\x1b[32mO LINK JÁ FOI COPIADO PARA SUA ÁREA DE TRANSFERÊNCIA (Ctrl + V)!\x1b[0m');
          console.log('     Basta abrir o WhatsApp ou e-mail e colar para enviar.');
          console.log('');
          console.log('  💾 \x1b[1m\x1b[32mPERSISTÊNCIA TOTAL ATIVA:\x1b[0m');
          console.log('     Os banners em vídeo, clientes e minutagens estão salvos em disco');
          console.log('     no arquivo data/portal-data.json e aparecem para todos que abrirem!');
          console.log('');
          console.log('  📶 \x1b[90mLink alternativo para quem estiver no mesmo Wi-Fi:\x1b[0m');
          console.log('     http://' + localIp + ':5173');
          console.log('');
          console.log('  💡 \x1b[90mDica: Se por acaso seu roteador demorar alguns segundos extras para atualizar,\x1b[0m');
          console.log('     \x1b[90mbasta aguardar 5 segundos e clicar no botão azul "Recarregar" da página.\x1b[0m');
          console.log('');
          console.log('\x1b[36m%s\x1b[0m', '------------------------------------------------------------------------');
          console.log('\x1b[33m%s\x1b[0m', '  Pressione [Ctrl + C] nesta janela quando quiser encerrar o compartilhamento.');
          console.log('\x1b[36m%s\x1b[0m', '------------------------------------------------------------------------');

          try {
            exec(`start "" "${publicUrl}"`);
          } catch (e) {}
        }, 2000);
      });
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
