```
███████╗███████╗██╗     ██╗  ██╗██╗   ██╗██████╗ ███████╗    ██████╗  ██████╗ ███████╗ █████╗ 
██╔════╝██╔════╝██║     ██║  ██║╚██╗ ██╔╝██╔══██╗██╔════╝    ██╔══██╗██╔═══██╗██╔════╝██╔══██╗
█████╗  █████╗  ██║     ██║  ██║ ╚████╔╝ ██████╔╝█████╗      ██████╔╝██║   ██║███████╗███████║
██╔══╝  ██╔══╝  ██║     ██║  ██║  ╚██╔╝  ██╔═══╝ ██╔══╝      ██╔══██╗██║   ██║╚════██║██╔══██║
██║     ███████╗███████╗███████║   ██║   ██║     ███████╗    ██║  ██║╚██████╔╝███████║██║  ██║
╚═╝     ╚══════╝╚══════╝╚══════╝   ╚═╝   ╚═╝     ╚══════╝    ╚═╝  ╚═╝ ╚═════╝ ╚══════╝╚═╝  ╚═╝
```

# Fellype Rosa — Portfólio Técnico de Alta Performance

> Portfólio de engenharia de infraestrutura, redes e DevOps. Uma fusão entre design editorial de luxo, estética cibernética e interatividade avançada.

---

## [ O Conceito: Dualidade On-Duty vs. Off-Duty ]

Inspirado no layout assimétrico e de alta fidelidade visual da página oficial do piloto de Fórmula 1 Lando Norris, este portfólio adota um **chaveador de modos kinético** no topo da página. Ele altera dinamicamente todo o ecossistema visual, paleta de cores e conteúdos da interface, refletindo as duas facetas da atuação de **Fellype Rosa**:

| ON-DUTY (Em Operação) | OFF-DUTY (No Laboratório) |
| :--- | :--- |
| **Estética:** Cybernetic Control Room (Laser F1 Red) | **Estética:** Cozy Workshop (Warm Nixie Tube Orange-Red) |
| **Foco:** Operações críticas corporativas e monitoramento ativo. | **Foco:** Estudos de baixo nível, homelabs e bases Obsidian Daedalus. |
| **Background:** Grid digital responsivo de alta tecnologia. | **Background:** Três fachos suaves de iluminação analógica radial. |
| **Componentes:** Status real de infraestrutura, contêineres e alarmes Zabbix. | **Componentes:** Servidor de IA local (Hermes), sintetizador de voz (Kokoro) e RAID 1. |

---

## [ Demonstração Visual (Modo Comparativo) ]

Abaixo estão capturas de tela divididas pelas seções principais da página, ilustrando a transição dinâmica de cores e interfaces entre os modos de operação:

### 1. Seção Principal (Hero & Terminal SSH Interativo)
O terminal é totalmente interativo, simulando um console Linux funcional com histórico interno, autocompletar e foco por clique.

| ON-DUTY (Painel de Monitoramento Ativo) | OFF-DUTY (Terminal DevOps & Homelab) |
| :---: | :---: |
| ![On-Duty Hero & Terminal](src/assets/readme/on-duty_hero_terminal.webp) | ![Off-Duty Hero & Terminal](src/assets/readme/off-duty_hero_terminal.webp) |

### 2. Galeria Asimétrica Horizontal (Slider Masonry de Cinema)
Uma releitura tridimensional do tradicional portfólio de fotos. Removemos os cards de grade tradicionais e implementamos um trilho horizontal com colunas simples ultra-largas, colunas duplas empilhadas e cartões editoriais com citações técnicas reais de infraestrutura.

| ON-DUTY (Fotos Técnicas e Auditorias) | OFF-DUTY (Especializações e Certificações) |
| :---: | :---: |
| ![On-Duty Gallery](src/assets/readme/on-duty_gallery.webp) | ![Off-Duty Gallery](src/assets/readme/off-duty_gallery.webp) |

### 3. DevOps Stack & Rodapé Editorial
No rodapé, os grids de projetos e o monitoramento em tempo real do Portainer mudam de contexto. O rodapé integra a logo vetorial de marca `Fellype Rosa` que troca de cor cineticamente com transições suaves.

| ON-DUTY (Métricas Docker & Portainer) | OFF-DUTY (Projetos de IA & Heurística Obsidian) |
| :---: | :---: |
| ![On-Duty DevOps & Footer](src/assets/readme/on-duty_devops_footer.webp) | ![Off-Duty DevOps & Footer](src/assets/readme/off-duty_devops_footer.webp) |

---

## [ Arquitetura e Stack Tecnológica ]

A aplicação foi projetada do zero sob rígidos princípios de Clean Code para agentes e performance web:

* **Core**: [React 19](https://react.dev/) + [TypeScript 6](https://www.typescriptlang.org/) (tipagem estática em toda a interface).
* **Styling**: [Vanilla CSS](https://developer.mozilla.org/pt-BR/docs/Web/CSS) (zero frameworks utilitários como Tailwind para garantir performance absoluta, fluidez de animações e controle total dos seletores kinéticos).
* **Banco de Dados Desacoplado**: Todos os metadados da galeria e certificados são extraídos em um arquivo JSON estático standalone em `src/data/gallery.json`, facilitando a inclusão futura de novas imagens e descrições longas estilo postagem de rede social.
* **Componentes Chave**:
  - **Lightbox Premium**: Fundo com desfoque de vidro acrílico (`backdrop-filter: blur(20px)`), suporte a swipe horizontal em dispositivos móveis, e ciclo infinito.
  - **Parallax & Coordinates Tracker**: Escuta activa das coordenadas do cursor para direcionar spotlights e glows no background em tempo real.
  - **Blinking Caret & Focus Emulation**: Caret customizado piscando no terminal e foco global ativado ao clicar em qualquer área do console.

---

## [ Segurança e Hardening (Secure Web Guidelines) ]

Como este é o portfólio de um especialista em Segurança Cibernética, aplicamos premissas de hardening militar em nível de servidor de aplicação:

* **Zero Vulnerabilidades**: Auditoria limpa com `npm audit` (0 falhas).
* **Mitigação de Injeção**: Código estruturado de forma defensiva, sem o uso de `dangerouslySetInnerHTML`, `eval()` ou parsing inseguro de strings.
* **Hardening de IP e Roteamento**: O arquivo de configuração principal do Nginx inclui um bloco `default_server` que dropa silenciosamente (`return 444`) qualquer requisição vinda de domínios deprecados (como `flly.dev.br`) ou diretamente pelo IP cru do servidor, impedindo o carregamento do portfólio fora dos canais oficiais.
* **Decoupling de Configurações Sensíveis**: Separamos a infraestrutura local em dois arquivos:
  - `nginx/nginx.conf`: Configurações globais e do portfólio (Público).
  - `nginx/nginx_temp.conf`: Roteamento proxy reverso dos outros serviços locais do VPS (Git-Ignored, mantendo suas rotas privadas e ocultas do repositório público).
* **Cabeçalhos HTTP Robustos**: Configuração direta do Nginx no contêiner injetando headers de segurança obrigatórios:
  - `X-Frame-Options: SAMEORIGIN` (previne clickjacking).
  - `X-Content-Type-Options: nosniff` (mitiga sniffing de arquivos).
  - `Referrer-Policy: no-referrer-when-downgrade`.
  - `Strict-Transport-Security (HSTS)` (garante HTTPS estrito).

---

## [ Docker Deployment & Orquestração ]

O portfólio é compilado e servido utilizando uma imagem Docker multi-stage ultra-leve (cerca de 20MB de tamanho final estático com Nginx Alpine):

### Estrutura do Dockerfile
```dockerfile
# Stage 1: Build da aplicação React/Vite
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Servidor Web Estático Nginx Seguro
FROM nginx:alpine
RUN rm -rf /usr/share/nginx/html/*
COPY --from=builder /app/dist /usr/share/nginx/html
# ... Injeção de configurações personalizadas e cabeçalhos de segurança ...
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Orquestrador de Stack Unificado (docker-compose.yml)
A infraestrutura centraliza o contêiner do portfólio e o gateway reverso Nginx principal em um único ambiente orquestrado:

```yaml
version: '3.8'

services:
  portfolio-app:
    build: .
    container_name: felipe-portfolio
    restart: unless-stopped
    ports:
      - "8094:80"
    networks:
      - site

  nginx:
    image: nginx:latest
    container_name: fellype-nginx
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx/nginx.conf:/etc/nginx/nginx.conf
      - ./nginx/mime.types:/etc/nginx/mime.types
      - ./nginx/nginx_temp.conf:/etc/nginx/nginx_temp.conf  # Ignorado no Git
    restart: always
    networks:
      chatwoot_default:
      evolution_evolution_net:
      site:
      gitlab:
      vigia:
      portainer:
      n8n:
      nextcloud:
        ipv4_address: 172.22.0.4

networks:
  site:
    external: true
  gitlab:
    external: true
  # ... Demais redes externas declaradas ...
```

### Inicialização e Build Local
Para subir o ambiente localmente ou em produção, utilize o comando do Docker Compose na pasta raiz:

```bash
docker compose up -d --build --remove-orphans
```

---

## [ Organização de Diretórios ]

```
.
├── dist/                   # Build compilado estático para produção
├── public/                 # Assets públicos estáticos (ícones e favicons)
│   ├── images/
│   │   ├── cert/           # Certificados técnicos em formato WebP
│   │   └── fotos/          # Fotos técnicas compactadas em WebP
│   └── logo.svg            # Vetorial cinético de assinatura Fellype Rosa
├── nginx/
│   ├── mime.types          # Tipos MIME suportados pelo servidor
│   ├── nginx.conf          # Configurações do Nginx e rotas do portfólio
│   └── nginx_temp.conf     # Configurações dos outros serviços (Ignorado pelo Git)
├── src/
│   ├── assets/             # Assets compilados do projeto
│   │   └── readme/         # Imagens otimizadas (WebP) para documentação
│   ├── components/         # Componentes isolados em React + TSX
│   │   ├── DockerDashboard.tsx
│   │   ├── Gallery.tsx     # Carrossel Masonry Draggable e Lightbox
│   │   ├── Terminal.tsx    # Console SSH interativo
│   │   └── ZabbixWidget.tsx
│   ├── data/
│   │   └── gallery.json    # Banco de dados centralizado da galeria
│   ├── App.tsx             # Arquivo principal (Layout e Chaveamento de Tema)
│   └── index.css           # Tokens de design e animações em Vanilla CSS
├── .gitignore              # Blindagem de segredos e credenciais locais
├── Dockerfile              # Setup multi-stage seguro
├── docker-compose.yml      # Orquestrador local da infraestrutura
└── README.md               # Esta documentação do projeto
```

---

## [ Proveniência e Manutenção ]

Este projeto e documentação foram estruturados e refinados em colaboração com inteligência artificial, respeitando as premissas de alto artesanato de código documentadas na heurística Obsidian Daedalus do autor.

* **Autor**: **[Fellype Rosa](https://github.com/fellypedarosa)**
* **Tecnologia**: DevOps, Infraestrutura de Redes e Engenharia de Computação.
