# Portal Hoje Eu Vou — Histórico Completo, Arquitetura e Diretrizes do Projeto

Este documento reúne todo o histórico de decisões, arquitetura técnica, diretrizes visuais e o estado atual do desenvolvimento do **Portal Hoje Eu Vou** (Santa Cruz do Sul - RS). 

Ele foi elaborado para que qualquer desenvolvedor colaborador (em especial o colega **Fernando**) possa entrar no projeto e atuar imediatamente no mesmo nível técnico, alinhamento visual e contexto de produto.

---

## 1. Visão Geral do Produto

- **Nome do Projeto:** Portal Hoje Eu Vou
- **Propósito:** O guia definitivo de entretenimento, eventos, gastronomia, turismo, cultura, cinema e lazer de Santa Cruz do Sul e região.
- **Mantenedor/Agência:** Respira Comunicação.
- **Público-alvo:** Moradores locais, turistas, apreciadores de gastronomia, estudantes universitários e o público de eventos da região dos Vales.

---

## 2. Stack Tecnológica

| Camada | Tecnologia | Função no Projeto |
|:---|:---|:---|
| **Linguagem / Framework** | React 18 (`react`, `react-dom`) | Single Page Application (SPA) reativa e rápida. |
| **Tooling & Build** | Vite 6 | Servidor de desenvolvimento ultrarrápido com Hot Module Replacement (HMR). |
| **Roteamento** | React Router DOM v6 | Roteador SPA com rotas aninhadas e resolvedor dinâmico de slugs na raiz (`/:slug`). |
| **Estilização** | Tailwind CSS 3.4 + Autoprefixer | Design system baseado em classes utilitárias, altamente responsivo. |
| **Ícones** | Lucide React | Biblioteca padronizada de ícones vetoriais em SVG. |
| **Persistência Local** | Node FS + `apiSync.js` | Endpoint middleware no Vite (`/api/save-data`) sincronizado com `data/portal-data.json`. |
| **Deploy & Homologação** | Cloudflare Tunnel (`cloudflared.exe`) | Acesso remoto instantâneo para aprovação de clientes sem deploy em nuvem. |

---

## 3. Diretrizes de Design e Regras Inegociáveis

1. **REGRA ZERO EMOJIS (CRUCIAL):**
   - É **estritamente proibido** utilizar emojis na interface gráfica do portal (nem em botões, títulos, rodapé ou badges).
   - Toda e qualquer representação visual de ícones deve utilizar a biblioteca **Lucide React** (`lucide-react`).
2. **Paleta de Cores Institucional:**
   - **Laranja Vibrante (Ação e Destaques):** `#FF6D00` (Hover: `#E65100` ou `#FF7D1A`).
   - **Azul Petróleo (Institucional e Fundo Noturno):** `#002B49` (Apoios: `#001F35` e `#05385C`).
   - **Neutros:** Branco `#FFFFFF`, Cinza Escuro `#1E293B`, Cinza Claro `#F8FAFC`.
3. **Responsividade e Limpeza Visual (Mobile First):**
   - A barra superior institucional (*top ribbon*) deve ser compacta em telas móveis, sem sobreposição de textos.
   - Títulos longos devem utilizar truncamento inteligente (`line-clamp-2` ou `line-clamp-3`) em telas móveis.
   - Botões de ação em banners devem ser fáceis de tocar com os dedos em smartphones.

---

## 4. Estrutura de Diretórios e Arquivos-Chave

```text
D:\Portal de Eventos Santa Cruz\
├── data\
│   └── portal-data.json          # Banco de dados local persistente (Eventos, Banners, Anunciantes, etc.)
├── public\                       # Assets estáticos, logos em vetor e fotos de demonstração
├── src\
│   ├── components\               # Componentes globais reutilizáveis
│   │   ├── Navbar.jsx            # Barra de navegação principal + top ribbon institucional + redes sociais
│   │   ├── Footer.jsx            # Rodapé institucional completo com selo Respira
│   │   ├── VideoHeroSlider.jsx   # Slider de banners da Home (suporta MP4, YouTube e Imagens)
│   │   ├── PodcastGlobalPlayer.jsx # Mini-player flutuante de podcast/áudio
│   │   ├── PodcastVideoModal.jsx # Modal para reprodução de videocasts (YouTube e MP4 local)
│   │   └── ...
│   ├── context\                  # React Contexts para distribuição de estado
│   │   ├── EventsContext.jsx     # Gestão da agenda de eventos
│   │   ├── BannersContext.jsx    # Gestão dos banners do Hero e in-feed
│   │   ├── AdvertisersContext.jsx# Anunciantes e parceiros comerciais
│   │   ├── PodcastContext.jsx    # Episódios de áudio e videocasts
│   │   └── ...
│   ├── pages\                    # Páginas e views completas do portal
│   │   ├── HomePage.jsx          # Página inicial vitrine com todas as seções
│   │   ├── AgendaPage.jsx        # Lista completa de eventos com filtros
│   │   ├── CinemaPage.jsx        # Filmes em cartaz e horários (Cinemark/Santa Cruz)
│   │   ├── PodcastPage.jsx       # Catálogo e player do videocast/podcast
│   │   ├── AdminDashboardPage.jsx# Painel administrativo backoffice
│   │   ├── DynamicDirectSlugPage.jsx # Roteador dinâmico de links curtos diretos (/:slug)
│   │   └── ...
│   ├── utils\
│   │   └── apiSync.js            # Middleware que grava alterações do Admin direto no disco
│   ├── App.jsx                   # Declaração do roteador React Router
│   └── main.jsx                  # Ponto de entrada React 18
├── COMPARTILHAR-ONLINE.bat       # Script para gerar link público temporário Cloudflare
├── ENVIAR-PARA-GITHUB.bat        # Script de 1 clique para sincronizar com o GitHub
├── INSTRUCOES-COLABORADOR.md     # Guia rápido de instalação para novos devs
└── HISTORICO-E-DIRETRIZES-DO-PROJETO.md # Este documento de alinhamento
```

---

## 5. Histórico Cronológico das Modificações Recentes

### 5.1. Hero Banner: Correção de Conflitos e Suporte a Múltiplos Formatos
- **Problema anterior:** Um bug visual exibia uma imagem estática sobreposta nos banners de vídeo na Home, impedindo a visualização limpa do vídeo.
- **Solução implementada:** O componente [`VideoHeroSlider.jsx`](file:///D:/Portal%20de%20Eventos%20Santa%20Cruz/src/components/VideoHeroSlider.jsx) foi refatorado. Agora ele detecta com precisão o tipo de mídia configurada:
  1. **Vídeo MP4 direto** (tag `<video autoplay loop muted playsInline>`).
  2. **Vídeo do YouTube** (iframe oficial sem controles intrusivos).
  3. **Imagem estática HD** com gradiente de legibilidade.
- **Paginação:** As antigas caixas retangulares gigantescas foram substituídas por **pontos discretos e minimalistas** no rodapé do slider (`w-7 h-2 bg-[#FF6D00]` para o slide ativo e `w-2 h-2 bg-white/40` para os inativos).

### 5.2. Otimização e Limpeza Visual Mobile
- **Problema anterior:** A barra superior preta apresentava poluição visual com textos quebrados em duas linhas em smartphones (`SANTA CRUZ` / `DO SUL`), com ícones comprimidos e o selo da agência concorrendo com o menu.
- **Solução implementada no [`Navbar.jsx`](file:///D:/Portal%20de%20Eventos%20Santa%20Cruz/src/components/Navbar.jsx):**
  - Rótulo da cidade simplificado para uma única linha horizontal no topo.
  - Alinhamento horizontal limpo para os ícones de redes sociais (**Instagram, Facebook e YouTube** com links da Respira Comunicação).
  - Ocultação do bloco de agência secundário em telas pequenas (`hidden sm:flex`).
  - Redução proporcional das tipografias e espaçamentos no mobile.

### 5.3. Sistema Completo de Podcasts e Videocasts (MP3 e MP4)
- **Problema anterior:** Apenas links do YouTube e Spotify podiam ser inseridos. Faltava suporte a arquivos locais do computador e videocasts em MP4.
- **Solução implementada:**
  - **No Admin ([`AdminDashboardPage.jsx`](file:///D:/Portal%20de%20Eventos%20Santa%20Cruz/src/pages/AdminDashboardPage.jsx)):**
    - Adicionado seletor de Formato: **Áudio (.MP3)** ou **Vídeo (.MP4)**.
    - Adicionado seletor de Origem: **Upload do Computador** ou **Link URL / Web**.
    - Suporte a upload direto de arquivo de mídia e upload de capa personalizada com conversão base64 e preview instantâneo.
  - **No Player do Portal ([`PodcastVideoModal.jsx`](file:///D:/Portal%20de%20Eventos%20Santa%20Cruz/src/components/PodcastVideoModal.jsx) e [`PodcastGlobalPlayer.jsx`](file:///D:/Portal%20de%20Eventos%20Santa%20Cruz/src/components/PodcastGlobalPlayer.jsx)):**
    - Suporte a reprodução de arquivos MP4 nativos via tag HTML5 `<video controls autoPlay>` junto ao suporte de vídeos do YouTube.
    - Badges visuais indicando se o episódio possui videocast disponível.

### 5.4. Roteamento de Slugs Curtos Diretos (`/:slug`)
- Para facilitar campanhas de marketing, outdoors e redes sociais, o portal suporta links sem prefixos de categorias.
- Exemplos:
  - `/oktoberfest-santa-cruz`
  - `/heilige-pocket`
  - `/lucia-helena-galvao-palestra`
- O componente [`DynamicDirectSlugPage.jsx`](file:///D:/Portal%20de%20Eventos%20Santa%20Cruz/src/pages/DynamicDirectSlugPage.jsx) pesquisa automaticamente entre eventos, palestras e anunciantes e renderiza a página dedicada correspondente.

---

## 6. Diagnóstico do Painel Administrativo e Próximos Passos

O painel administrativo atual funciona e salva dados em disco, mas apresenta uma oportunidade crucial de refatoração para escalabilidade:

### Diagnóstico Técnico Atual
- O arquivo [`AdminDashboardPage.jsx`](file:///D:/Portal%20de%20Eventos%20Santa%20Cruz/src/pages/AdminDashboardPage.jsx) possui mais de 7.600 linhas em um único componente monolítico.
- A área de **Cinema** ainda está em arquivo estático (`src/data/cinema.js`) e não possui telas no Admin.

### Plano de Próximos Passos (Backlog Recomendado):
1. **Modularização do Admin (Refatoração de Pastas):**
   - Dividir o painel em subcomponentes por módulo sob `src/pages/admin/`:
     - `AdminAgendaModule.jsx` (Eventos, Festas, Palestras)
     - `AdminCinemaModule.jsx` (Cadastro dinâmico de filmes, trailers, horários e salas)
     - `AdminBannersModule.jsx` (Hero slider, banners in-feed)
     - `AdminPodcastsModule.jsx` (Episódios MP3 e videocasts MP4)
     - `AdminAdvertisersModule.jsx` (Anunciantes, Guia Comercial e Slugs Diretos)
   - Substituir a barra horizontal superior por uma **Sidebar vertical fixa à esquerda**.
2. **Interruptor "Exibir na Home" (Vitrine):**
   - Adicionar uma flag booleana simples (`showOnHome: true/false`) em eventos, filmes e conteúdos para que o administrador decida com um clique o que vai para a capa, sem depender de ordenações automáticas no código.
3. **Módulo Dinâmico de Cinema:**
   - Mover a chave `"movies": []` para dentro de `data/portal-data.json`, permitindo adicionar estreias e remover filmes que saíram de cartaz diretamente pelo Admin.
4. **Integração de WebRádio / Player Spotify:**
   - Adicionar widget de streaming de áudio ao vivo e playlist semanal do Spotify no rodapé ou na barra lateral.

---

## 7. Instruções para o Colaborador

### Como Clonar e Rodar
1. Clone o repositório oficial privado:
   ```bash
   git clone https://github.com/respiracomunicacao/portal-hoje-eu-vou.git
   cd portal-hoje-eu-vou
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o servidor local:
   ```bash
   npm run dev
   ```
4. Acesse: `http://localhost:5173`

### Como Criar Links de Demonstração para Clientes
- Caso queira mostrar o site em tempo real para um cliente sem fazer deploy, basta executar o arquivo `COMPARTILHAR-ONLINE.bat` na raiz. Ele criará um túnel seguro Cloudflare e copiará o link público para a área de transferência.

---

*Documento gerado e sincronizado com o repositório oficial da Respira Comunicação.*
