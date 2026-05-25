import { useState, useEffect } from 'react';
import {
  Shield,
  Activity,
  Cpu,
  Mail,
  Linkedin,
  Terminal as TermIcon,
  Layers,
  ChevronRight,
  Database,
  ArrowUpRight,
  Compass,
  Zap,
  Coffee,
  Volume2,
  Brain,
  Github,
  MessageCircle
} from 'lucide-react';
import Terminal from './components/Terminal';
import DockerDashboard from './components/DockerDashboard';
import ZabbixWidget from './components/ZabbixWidget';
import Gallery from './components/Gallery';

export default function App() {
  const [mode, setMode] = useState<'on-duty' | 'off-duty'>('on-duty');

  // Propaga o data-mode para os elementos raiz html e body para evitar flashes brancos e herança de cor quebrada
  useEffect(() => {
    document.documentElement.setAttribute('data-mode', mode);
    document.body.setAttribute('data-mode', mode);
  }, [mode]);

  // Rastreamento Dinâmico de Coordenadas de Mouse para o Spotlight Glow
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const skillsData = [
    {
      category: 'Virtualização & DevOps',
      icon: <Layers size={18} style={{ color: 'var(--color-accent)' }} />,
      items: ['Docker & Portainer Stacks', 'GitLab CI/CD Pipelines', 'Hyper-V Virtualization', 'Docker Custom Networks', 'Rclone Cloud Backup Mirroring']
    },
    {
      category: 'Segurança & Redes',
      icon: <Shield size={18} style={{ color: 'var(--color-accent)' }} />,
      items: ['OPNsense & pfSense Hardening', 'Active Directory & Entra ID', 'Mitigação de ARP Storms & Loops', 'Cloudflare Tunnel Secure Access', 'IPsec & OpenVPN IPS/IDS']
    },
    {
      category: 'Monitoramento & Dados',
      icon: <Activity size={18} style={{ color: 'var(--color-accent)' }} />,
      items: ['Zabbix Proactive Monitoring', 'Grafana Analytics Dashboards', 'Looker Studio Metrics', 'UniFi Network Controllers', 'Custom Webhook Alerts (Telegram/Slack)']
    },
    {
      category: 'Desenvolvimento & Automação',
      icon: <Cpu size={18} style={{ color: 'var(--color-accent)' }} />,
      items: ['Python (Flask, OpenCV for Vigia)', 'PowerShell Scripting (Winget Auto)', 'Bash Shell Scripts', 'n8n Workflow Automation', 'React, TypeScript & REST APIs']
    }
  ];

  return (
    <div data-mode={mode} style={{ position: 'relative', overflowX: 'hidden', backgroundColor: 'var(--color-bg)', color: 'var(--color-text-primary)', transition: 'background-color var(--animation-default), color var(--animation-default)', minHeight: '100vh' }}>
      {/* Textura SVG de Ruído Orgânico Matemática */}
      <div className="noise-texture"></div>

      {/* Feixe de Luz Dinâmico (Spotlight Glow) */}
      <div className="cursor-spotlight-glow"></div>

      {/* Floating Header */}
      <header className="premium-header">
        {/* Assinatura / Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <svg viewBox="0 0 100 100" style={{ width: '22px', height: '22px', display: 'block' }}>
            <rect x="5" y="5" width="90" height="90" rx="22" fill="#09090b" stroke="var(--color-border)" strokeWidth="1.5" style={{ transition: 'stroke 0.3s ease' }} />
            <g fill="var(--color-accent)" style={{ transition: 'fill 0.3s ease' }}>
              <path d="M 25 25 H 35 V 75 H 25 Z" />
              <rect x="23" y="34" width="14" height="2.5" rx="0.5" fill="#09090b" />
              <rect x="23" y="47" width="14" height="2.5" rx="0.5" fill="#09090b" />
              <rect x="23" y="60" width="14" height="2.5" rx="0.5" fill="#09090b" />
              <circle cx="27" cy="35.25" r="0.75" fill="#10b981" />
              <circle cx="27" cy="48.25" r="0.75" fill="#10b981" />
              <circle cx="27" cy="61.25" r="0.75" fill="#10b981" />
              <path d="M 35 25 H 72 L 64 35 H 35 Z" />
              <path d="M 35 44 H 56 L 50 52 H 35 Z" />
              <circle cx="62" cy="48" r="2.5" />
              <circle cx="70" cy="30" r="1.5" opacity="0.7" />
            </g>
          </svg>
          <span className="premium-logo-text">
            FELLYPE ROSA
          </span>
        </div>

        {/* MODO TOGGLE DE LUXO - INSPIRAÇÃO LANDO */}
        <div className="mode-toggle-wrap">
          <button
            onClick={() => setMode('on-duty')}
            className={`mode-toggle-btn ${mode === 'on-duty' ? 'active' : ''}`}
          >
            <Zap size={10} /> <span className="toggle-btn-text">On-Duty</span>
          </button>
          <button
            onClick={() => setMode('off-duty')}
            className={`mode-toggle-btn ${mode === 'off-duty' ? 'active' : ''}`}
          >
            <Coffee size={10} /> <span className="toggle-btn-text">Off-Duty</span>
          </button>
        </div>

        {/* Contact Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <a href="mailto:fellypedarosa@icloud.com" title="E-mail" style={{ color: 'var(--color-text-primary)', display: 'flex', alignItems: 'center' }}>
            <Mail size={16} style={{ transition: 'var(--transition-fast)' }} onMouseOver={e => e.currentTarget.style.color = 'var(--color-accent)'} onMouseOut={e => e.currentTarget.style.color = 'var(--color-text-primary)'} />
          </a>
          <a href="https://linkedin.com/in/fellyperosa" target="_blank" rel="noopener noreferrer" title="LinkedIn" style={{ color: 'var(--color-text-primary)', display: 'flex', alignItems: 'center' }}>
            <Linkedin size={16} style={{ transition: 'var(--transition-fast)' }} onMouseOver={e => e.currentTarget.style.color = 'var(--color-accent)'} onMouseOut={e => e.currentTarget.style.color = 'var(--color-text-primary)'} />
          </a>
          <a href="https://github.com/fellypedarosa" target="_blank" rel="noopener noreferrer" title="GitHub" style={{ color: 'var(--color-text-primary)', display: 'flex', alignItems: 'center' }}>
            <Github size={16} style={{ transition: 'var(--transition-fast)' }} onMouseOver={e => e.currentTarget.style.color = 'var(--color-accent)'} onMouseOut={e => e.currentTarget.style.color = 'var(--color-text-primary)'} />
          </a>
          <a href="https://wa.me/5551995849770" target="_blank" rel="noopener noreferrer" title="WhatsApp" style={{ color: 'var(--color-text-primary)', display: 'flex', alignItems: 'center' }}>
            <MessageCircle size={16} style={{ transition: 'var(--transition-fast)' }} onMouseOver={e => e.currentTarget.style.color = 'var(--color-accent)'} onMouseOut={e => e.currentTarget.style.color = 'var(--color-text-primary)'} />
          </a>
        </div>
      </header>

      {/* HERO SECTION DE IMPACTO EDITORIAL */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-grid">
            {/* Esquerda: Editorial Text */}
            <div className="hero-left">
              <span className="eyebrow-text">
                {mode === 'on-duty'
                  ? 'TI INFRASTRUCTURE & CYBER-SECURITY'
                  : 'DEVOPS / HARDWARE LAB / OBSIDIAN MCP'}
              </span>
              <h1 className="headline-giant">
                {mode === 'on-duty' ? (
                  <>
                    Sistemas de <br />
                    <em>Alta Disponibilidade</em> <br />
                    <span className="text-accent">24x7</span> ininterruptos.
                  </>
                ) : (
                  <>
                    Laboratório <em>&</em> <br />
                    Automação <br />
                    <span className="text-accent">Sistêmica</span> autônoma.
                  </>
                )}
              </h1>
              <p style={{ fontSize: '1.05rem', color: 'var(--color-text-secondary)', marginTop: '2.5rem', marginBottom: '3rem', maxWidth: '580px', transition: 'color var(--animation-default)' }}>
                {mode === 'on-duty' ? (
                  <>
                    Lidero a infraestrutura corporativa do grupo Transul, HMED e Transalva. Em operações médicas críticas, incidentes de rede custam vidas. Aplico engenharia de firewalls OPNsense e monitoramento Zabbix para resolver problemas <em>antes que eles aconteçam</em>.
                  </>
                ) : (
                  <>
                    Exploro o Arch Linux sob Wayland, gerencio stacks de containers via Portainer no Ubuntu Server, estruturo backups RAID 1 com espelhamento Rclone e orquestro minha base de conhecimento do Obsidian através do ecossistema <strong>Daedalus MCP</strong>.
                  </>
                )}
              </p>
              
              <div className="hero-buttons-container">
                <a href="#experiencia" className="btn-premium" style={{ textDecoration: 'none' }}>
                  Conhecer Trajetória <ChevronRight size={14} />
                </a>
                <a href="#galeria" className="btn-premium" style={{ textDecoration: 'none', borderColor: 'var(--color-border)' }}>
                  Galeria de Mídia <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            {/* Direita: Terminal Interativo */}
            <div className="hero-right">
              <Terminal />
            </div>
          </div>
        </div>
      </section>

      {/* LETREIROS INFINITOS (INFINITE MARQUEES) */}
      <section style={{ overflow: 'hidden', padding: '2rem 0' }}>
        {/* Letreiro 1: Esquerda */}
        <div className="marquee-w">
          <div className="marquee-scroll">
            <div className="marquee-list">
              {['Docker', 'Portainer', 'OPNsense', 'pfSense', 'Zabbix', 'Grafana', 'Active Directory', 'Hyper-V', 'Linux', 'Ubuntu Server'].map((t, i) => (
                <div key={i} className="marquee-item">
                  <span>{t}</span>
                  <span className="marquee-item-bullet"></span>
                </div>
              ))}
            </div>
            <div className="marquee-list">
              {['Docker', 'Portainer', 'OPNsense', 'pfSense', 'Zabbix', 'Grafana', 'Active Directory', 'Hyper-V', 'Linux', 'Ubuntu Server'].map((t, i) => (
                <div key={i} className="marquee-item">
                  <span>{t}</span>
                  <span className="marquee-item-bullet"></span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Letreiro 2: Direita (Reverso) */}
        <div className="marquee-w" style={{ marginTop: '1.5rem', borderTop: 'none' }}>
          <div className="marquee-scroll">
            <div className="marquee-list reverse">
              {['Python', 'Flask', 'OpenCV', 'PowerShell', 'Bash', 'n8n', 'Chatwoot', 'Evolution API', 'PostgreSQL', 'Looker Studio'].map((t, i) => (
                <div key={i} className="marquee-item" style={{ color: 'var(--color-accent)', opacity: 0.8 }}>
                  <span>{t}</span>
                  <span className="marquee-item-bullet" style={{ backgroundColor: 'var(--color-text-primary)' }}></span>
                </div>
              ))}
            </div>
            <div className="marquee-list reverse">
              {['Python', 'Flask', 'OpenCV', 'PowerShell', 'Bash', 'n8n', 'Chatwoot', 'Evolution API', 'PostgreSQL', 'Looker Studio'].map((t, i) => (
                <div key={i} className="marquee-item" style={{ color: 'var(--color-accent)', opacity: 0.8 }}>
                  <span>{t}</span>
                  <span className="marquee-item-bullet" style={{ backgroundColor: 'var(--color-text-primary)' }}></span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO PRINCIPAL DINÂMICA (ON-DUTY / OFF-DUTY CONTENT) */}
      <section className="section-padding" id="sobre" style={{ background: 'rgba(0,0,0,0.15)', borderTop: '1px solid var(--color-border)', transition: 'border-color var(--animation-default)' }}>
        <div className="container">
          {mode === 'on-duty' ? (
            /* CONTEÚDO ON-DUTY (INFRAESTRUTURA & REDES CORPORATIVAS) */
            <div className="content-grid">
              {/* Esquerda: Info Alertas */}
              <div className="content-left">
                <span className="eyebrow-text">Operação Crítica Médica</span>
                <h2 className="headline-section">Infraestrutura 24x7 <em>&</em> Monitoramento</h2>
                <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem', lineHeight: '1.7' }}>
                  Gerencio autonomamente a infraestrutura de redes e telecomunicações de todo o grupo Transul, abrangendo bases críticas nas regiões Sul e Sudeste. Em serviços médicos móveis, manter conectividade estável no IRIS ERP, roteamentos SIP Asterisk e redundância failover de internet é fundamental para salvar vidas.
                </p>
                <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2.5rem', lineHeight: '1.7' }}>
                  Administro firewalls em OPNsense com hardening estrito de portas, detecto e elimino tempestades ARP e packet storms na rede local, gerencio switches gerenciáveis Juniper/Cisco e UniFi Controller e monitoro servidores de arquivos e acessos via Active Directory.
                </p>
                
                {/* Zabbix Alertas Widget */}
                <ZabbixWidget />
              </div>

              {/* Direita: Docker stack / Portainer */}
              <div className="content-right" id="laboratorio">
                <DockerDashboard />
              </div>
            </div>
          ) : (
            /* CONTEÚDO OFF-DUTY (HOMELAB & DEVOPS INDEPENDENTE) */
            <div className="content-grid">
              {/* Esquerda: Homelab e Linux details */}
              <div className="content-six-left">
                <span className="eyebrow-text">DevOps & Hardware Lab</span>
                <h2 className="headline-section">Infraestrutura Doméstica <em>&</em> Armazenamento</h2>
                <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem', lineHeight: '1.7' }}>
                  Acredito que a verdadeira competência em infraestrutura se consolida testando setups in nível de hardware e kernel. Tenho um servidor Ubuntu local dedicado onde simulo arquiteturas corporativas de storage, virtualização e automação.
                </p>
                <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem', lineHeight: '1.7' }}>
                  Em minha máquina diária, utilizo o **Arch Linux com KDE Plasma no Wayland** em um processador AMD Ryzen 5, com scripts PowerShell customizados para automatizar o winget instalando pacotes do zero no ambiente Windows.
                </p>

                {/* Homelab Grid Cards */}
                <div className="homelab-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '2rem' }}>
                  <div className="premium-card" style={{ padding: '1.5rem' }}>
                    <Database size={18} style={{ color: 'var(--color-accent)', marginBottom: '8px' }} />
                    <h4 style={{ fontSize: '0.9rem', color: 'var(--color-text-primary)', marginBottom: '4px' }}>RAID 1 Mirroring</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                      Dois discos rígidos de 500GB configurados em espelhamento RAID 1 exclusivo para resiliência de bancos PostgreSQL.
                    </p>
                  </div>
                  <div className="premium-card" style={{ padding: '1.5rem' }}>
                    <Compass size={18} style={{ color: 'var(--color-accent)', marginBottom: '8px' }} />
                    <h4 style={{ fontSize: '0.9rem', color: 'var(--color-text-primary)', marginBottom: '4px' }}>Rclone Mirror Sync</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                      HD de 1TB dedicado para backups sistemáticos, espelhado de forma automática criptografada para o Google Drive.
                    </p>
                  </div>
                  <div className="premium-card" style={{ padding: '1.5rem' }}>
                    <TermIcon size={18} style={{ color: 'var(--color-accent)', marginBottom: '8px' }} />
                    <h4 style={{ fontSize: '0.9rem', color: 'var(--color-text-primary)', marginBottom: '4px' }}>Smart Cam Vigia</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                      Código de monitoramento em Python (Flask) integrado com a biblioteca OpenCV para processamento de movimento em tempo real.
                    </p>
                  </div>
                  <div className="premium-card" style={{ padding: '1.5rem' }}>
                    <Cpu size={18} style={{ color: 'var(--color-accent)', marginBottom: '8px' }} />
                    <h4 style={{ fontSize: '0.9rem', color: 'var(--color-text-primary)', marginBottom: '4px' }}>n8n Automation</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                      Fluxos complexos de comunicação orquestrando APIs, webhooks de Zabbix, Chatwoot e Evolution API.
                    </p>
                  </div>
                  <div className="premium-card" style={{ padding: '1.5rem' }}>
                    <Brain size={18} style={{ color: 'var(--color-accent)', marginBottom: '8px' }} />
                    <h4 style={{ fontSize: '0.9rem', color: 'var(--color-text-primary)', marginBottom: '4px' }}>Hermes LLM Server</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                      Servidor de LLMs local rodando modelos como Qwen via Docker GPU em hardware legado na porta 11434.
                    </p>
                  </div>
                  <div className="premium-card" style={{ padding: '1.5rem' }}>
                    <Volume2 size={18} style={{ color: 'var(--color-accent)', marginBottom: '8px' }} />
                    <h4 style={{ fontSize: '0.9rem', color: 'var(--color-text-primary)', marginBottom: '4px' }}>Kokoro TTS Server</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                      Orquestração local do Kokoro Text-to-Speech por GPU com persistência de modelos e API REST rápida.
                    </p>
                  </div>
                </div>
              </div>

              {/* Direita: Daedalus Obsidian MCP details */}
              <div className="content-six-right">
                <div className="premium-card" style={{ border: '1px solid var(--color-border)', padding: '3rem' }}>
                  <span className="eyebrow-text">Obsidian Vault Connections</span>
                  <h3 style={{ fontSize: '1.6rem', fontFamily: 'var(--font-hero-header)', marginBottom: '1rem', color: 'var(--color-text-primary)' }}>
                    Conexão Ativa: Obsidian Daedalus MCP
                  </h3>
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginBottom: '2rem', lineHeight: '1.6' }}>
                    Desenvolvi o <strong>Daedalus</strong>, um ecossistema que transforma meu Obsidian em um servidor <strong>Model Context Protocol (MCP)</strong> focado em tecnologia. Inspirado por Andrej Karpathy e alimentado por 61 vídeos transcritos do Fabio Akita, ele sintetiza fontes brutas e gera grafos navegáveis em tempo real para agentes de IA (como o agente que operou esta sessão!).
                  </p>
                  <div style={{ background: 'rgba(0, 0, 0, 0.4)', border: '1px solid var(--color-border)', padding: '1.5rem', borderRadius: '4px', fontFamily: 'monospace', fontSize: '0.75rem' }}>
                    <div style={{ color: 'var(--color-accent)', marginBottom: '6px' }}>// Daedalus Core Specifications</div>
                    <div style={{ color: 'var(--color-text-secondary)' }}>
                      {`{
  "vault_status": "🏆 EXCELLENT",
  "active_nodes": 68,
  "internal_links": 203,
  "hub_nodes": 17,
  "mcp_tools": ["summary", "search", "read", "crawl", "audit", "save_raw_ai_memory"],
  "corpus_base": "Fabio Akita (61 transcr.)"
}`}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SEÇÃO DO MAPA DE HABILIDADES CORPORATIVAS */}
      <section className="section-padding" id="habilidades" style={{ borderTop: '1px solid var(--color-border)', transition: 'border-color var(--animation-default)' }}>
        <div className="container">
          <div style={{ marginBottom: '4rem', textAlign: 'center' }}>
            <span className="eyebrow-text">Estrutura de Especialização</span>
            <h2 className="headline-section">Mapa de Competências de Infraestrutura</h2>
            <p style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
              Orquestração e governança centralizada de TI abrangendo desde conexões de telecomunicações de borda até APIs de automação.
            </p>
          </div>

          <div className="skills-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
            {skillsData.map((skill, index) => (
              <div key={index} className="premium-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
                  {skill.icon}
                  <h3 style={{ fontSize: '1rem', fontFamily: 'var(--font-hero-header)', color: 'var(--color-text-primary)', transition: 'color var(--animation-default)' }}>{skill.category}</h3>
                </div>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {skill.items.map((item, idx) => (
                    <li key={idx} style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: '8px', transition: 'color var(--animation-default)' }}>
                      <span style={{ color: 'var(--color-accent)', fontSize: '1.1rem', transition: 'color var(--animation-default)' }}>•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO DA LINHA DO TEMPO TRAJETÓRIA */}
      <section className="section-padding" id="experiencia" style={{ background: 'rgba(0,0,0,0.1)', borderTop: '1px solid var(--color-border)', transition: 'border-color var(--animation-default)' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <div style={{ marginBottom: '4rem', textAlign: 'center' }}>
            <span className="eyebrow-text">Cronologia Corporativa</span>
            <h2 className="headline-section">Trajetória e Experiência</h2>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
              Bagagem profunda de atuação na linha de frente de TI em ambientes escaláveis de alta criticidade e redes.
            </p>
          </div>

          <div className="cyber-timeline">
            {/* Transul */}
            <div className="cyber-timeline-item">
              <div style={{ color: 'var(--color-accent)', fontWeight: 'bold', fontSize: '0.8rem', fontFamily: 'monospace', marginBottom: '4px', transition: 'color var(--animation-default)' }}>SETEMBRO DE 2025 – ATUAL</div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--color-text-primary)', fontFamily: 'var(--font-hero-header)', transition: 'color var(--animation-default)' }}>Analista de TI Jr</h3>
              <h4 style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', fontWeight: '500', marginBottom: '1.2rem' }}>Transul Emergências Médicas (Grupo Transul, HMED e Transalva)</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginBottom: '12px', lineHeight: '1.7' }}>
                Principal gestor da infraestrutura física e lógica corporativa de forma totalmente autônoma, garantindo alta disponibilidade ininterrupta para sistemas críticos de suporte médico 24x7 nas bases Sul e Sudeste.
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', paddingLeft: '0', fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                <li style={{ lineHeight: '1.6' }}>
                  <strong style={{ color: 'var(--color-text-primary)' }}>• Administração de Infraestrutura Core:</strong> Gestão integral de servidores Windows Server Active Directory, UniFi Controller, VPNs seguras, switches gerenciáveis de borda e servidores de arquivos persistentes.
                </li>
                <li style={{ lineHeight: '1.6' }}>
                  <strong style={{ color: 'var(--color-text-primary)' }}>• Hardening e Migração OPNsense:</strong> Modernização contínua com migração do perímetro para firewalls <span style={{ color: 'var(--color-accent)', transition: 'color var(--animation-default)' }}>OPNsense</span> com políticas rigorosas contra intrusão (IPS/IDS), isolamento lógico de VLANs e eliminação de tempestades ARP e loops de rede.
                </li>
                <li style={{ lineHeight: '1.6' }}>
                  <strong style={{ color: 'var(--color-text-primary)' }}>• Telefonia IP &amp; SIP Trunk:</strong> Liderança na implantação do novo sistema de telefonia digital VoIP (migração de operadora de voz em lote, regras de roteamento SIP, controle de ramais e aplicativos softphone).
                </li>
                <li style={{ lineHeight: '1.6' }}>
                  <strong style={{ color: 'var(--color-text-primary)' }}>• Redes Remotas e Redundância WAN:</strong> Estruturação física completa de racks, conectorização CAT6 e implementação de links redundantes com failover automático de internet WAN em bases médicas geograficamente distribuídas.
                </li>
                <li style={{ lineHeight: '1.6' }}>
                  <strong style={{ color: 'var(--color-text-primary)' }}>• Monitoramento Proativo Zabbix:</strong> Implantação e customização de alertas automáticos em tempo real via Zabbix para detectar previamente lentidões de link ou quedas de servidores críticos.
                </li>
                <li style={{ lineHeight: '1.6' }}>
                  <strong style={{ color: 'var(--color-text-primary)' }}>• Gestão de Sistemas Críticos:</strong> Administração de sistemas DVR de câmeras de segurança, e-mails institucionais e plataformas essenciais: <span style={{ color: '#fff' }}>IRIS (ERP de ambulâncias)</span>, OMIE e RD Station.
                </li>
              </ul>
            </div>

            {/* Rastek */}
            <div className="cyber-timeline-item">
              <div style={{ color: 'var(--color-accent)', fontWeight: 'bold', fontSize: '0.8rem', fontFamily: 'monospace', marginBottom: '4px', transition: 'color var(--animation-default)' }}>SETEMBRO DE 2024 – JUNHO DE 2025</div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--color-text-primary)', fontFamily: 'var(--font-hero-header)', transition: 'color var(--animation-default)' }}>Técnico de Suporte N2</h3>
              <h4 style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', fontWeight: '500', marginBottom: '1.2rem' }}>Rastek Soluções em TI</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginBottom: '12px', lineHeight: '1.7' }}>
                Suporte de segundo nível e governança técnica focado em segurança de acessos, conformidade LGPD e estabilidade física/digital em nuvem de empresas B2B de diversos setores de mercado.
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', paddingLeft: '0', fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                <li style={{ lineHeight: '1.6' }}>
                  <strong style={{ color: 'var(--color-text-primary)' }}>• Identidades e Active Directory:</strong> Controle granular de privilégios de acesso e segurança física/digital de usuários corporativos com foco em eficiência organizacional.
                </li>
                <li style={{ lineHeight: '1.6' }}>
                  <strong style={{ color: 'var(--color-text-primary)' }}>• Administração de Redes Híbridas:</strong> Setup de contas, provisionamento de e-mails em lote, atribuição de licenças de segurança e gerenciamento centralizado em <span style={{ color: '#fff' }}>Microsoft Entra ID (Azure)</span> e Google Workspace.
                </li>
                <li style={{ lineHeight: '1.6' }}>
                  <strong style={{ color: 'var(--color-text-primary)' }}>• Orquestração SharePoint:</strong> Estruturação lógica de bibliotecas corporativas, sincronização e segurança na nuvem do ecossistema Microsoft 365 para colaboração fluida de equipes.
                </li>
              </ul>
            </div>

            {/* Nextep */}
            <div className="cyber-timeline-item">
              <div style={{ color: 'var(--color-accent)', fontWeight: 'bold', fontSize: '0.8rem', fontFamily: 'monospace', marginBottom: '4px', transition: 'color var(--animation-default)' }}>ABRIL DE 2023 – MAIO DE 2024</div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--color-text-primary)', fontFamily: 'var(--font-hero-header)', transition: 'color var(--animation-default)' }}>Técnico de Suporte N1 (Sênior de Equipe)</h3>
              <h4 style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', fontWeight: '500', marginBottom: '1.2rem' }}>Nextep Soluções em TI</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginBottom: '12px', lineHeight: '1.7' }}>
                Membro sênior e principal ponto de escalabilidade da equipe técnica, reconhecido pela alta assertividade em redes, suporte avançado a servidores locais e integração logística/fiscal.
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', paddingLeft: '0', fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                <li style={{ lineHeight: '1.6' }}>
                  <strong style={{ color: 'var(--color-text-primary)' }}>• Servidores Windows e Virtualização:</strong> Configuração avançada de servidores locais, virtualização nativa com <span style={{ color: '#fff' }}>Hyper-V</span>, redes privadas virtuais VPN, firewalls e controle de conexões remotas via Terminal Services (TS).
                </li>
                <li style={{ lineHeight: '1.6' }}>
                  <strong style={{ color: 'var(--color-text-primary)' }}>• Storage RAID e APs:</strong> Configuração física e lógica de arrays de redundância de disco <span style={{ color: '#fff' }}>RAID 0 / RAID 1</span> em servidores baseados em Windows Server 2016 e administração Wi-Fi centralizada no UniFi Controller.
                </li>
                <li style={{ lineHeight: '1.6' }}>
                  <strong style={{ color: 'var(--color-text-primary)' }}>• Automação Logística &amp; ERPs:</strong> Suporte avançado de hardware comercial especializado (balanças, PIN pads, PDVs) e suporte integral a bancos de dados relacionais e ERPs fiscais (Open e VR).
                </li>
                <li style={{ lineHeight: '1.6' }}>
                  <strong style={{ color: 'var(--color-text-primary)' }}>• Suporte de Alta Escala:</strong> Média diária de <span style={{ color: 'var(--color-accent)', transition: 'color var(--animation-default)', fontWeight: 'bold' }}>7 atendimentos remotos complexos</span> simultâneos utilizando AnyDesk, TeamViewer e VNC via túneis criptografados VPN.
                </li>
                <li style={{ lineHeight: '1.6' }}>
                  <strong style={{ color: 'var(--color-text-primary)' }}>• Documentação de Base na MILVUS:</strong> Elaboração sistemática de artigos e bases de conhecimento técnicos de infraestrutura no sistema MILVUS, e edição de tutoriais de treinamento técnico em vídeo.
                </li>
              </ul>
            </div>

            {/* Hospital GHC */}
            <div className="cyber-timeline-item">
              <div style={{ color: 'var(--color-accent)', fontWeight: 'bold', fontSize: '0.8rem', fontFamily: 'monospace', marginBottom: '4px', transition: 'color var(--animation-default)' }}>DEZEMBRO DE 2021 – ABRIL DE 2023</div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--color-text-primary)', fontFamily: 'var(--font-hero-header)', transition: 'color var(--animation-default)' }}>Estagiário de TI</h3>
              <h4 style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', fontWeight: '500', marginBottom: '1.2rem' }}>Hospital Nossa Senhora da Conceição (GHC)</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginBottom: '12px', lineHeight: '1.7' }}>
                Atuação em suporte presencial dinâmico cobrindo rotinas de hardware complexo e infraestrutura lógica em toda a rede física do complexo hospitalar de alta criticidade e fluxo do GHC.
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', paddingLeft: '0', fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                <li style={{ lineHeight: '1.6' }}>
                  <strong style={{ color: 'var(--color-text-primary)' }}>• Laboratório de Hardware:</strong> Reparo corretivo, montagem, diagnósticos físicos de barramentos, limpeza química preventiva e formatação massiva de desktops e periféricos de postos médicos.
                </li>
                <li style={{ lineHeight: '1.6' }}>
                  <strong style={{ color: 'var(--color-text-primary)' }}>• Infraestrutura de Redes e Conectorização:</strong> Crimpagem massiva de cabos CAT5e/CAT6 estruturados, organização e estruturação de cabeamentos e patch panels nos racks principais, e interconexão de switches gerenciáveis <span style={{ color: '#fff' }}>Cisco e Juniper</span>.
                </li>
              </ul>
            </div>
          </div>

          {/* Formação Acadêmica */}
          <div style={{ marginTop: '6rem', borderTop: '1px solid var(--color-border)', paddingTop: '4rem', transition: 'border-color var(--animation-default)' }}>
            <h3 style={{ fontFamily: 'var(--font-hero-header)', fontSize: '1.6rem', color: 'var(--color-text-primary)', marginBottom: '2.5rem', textAlign: 'center', transition: 'color var(--animation-default)' }}>Formação Acadêmica</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
              <div className="premium-card">
                <div style={{ color: 'var(--color-accent)', fontWeight: 'bold', fontSize: '0.8rem', fontFamily: 'monospace', marginBottom: '4px', transition: 'color var(--animation-default)' }}>PREVISÃO: JANEIRO 2027</div>
                <h4 style={{ fontFamily: 'var(--font-hero-header)', fontSize: '1rem', color: 'var(--color-text-primary)', marginBottom: '4px', transition: 'color var(--animation-default)' }}>Ciência da Computação</h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>Bacharelado // UniRitter</p>
              </div>
              <div className="premium-card">
                <div style={{ color: 'var(--color-accent)', fontWeight: 'bold', fontSize: '0.8rem', fontFamily: 'monospace', marginBottom: '4px', transition: 'color var(--animation-default)' }}>CONCLUÍDO: FEVEREIRO 2023</div>
                <h4 style={{ fontFamily: 'var(--font-hero-header)', fontSize: '1rem', color: 'var(--color-text-primary)', marginBottom: '4px', transition: 'color var(--animation-default)' }}>Técnico em Informática</h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>QI Faculdade Técnica</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CARROSSEL CINEMÁTICO DE SLIDER HORIZONTAL */}
      <Gallery />

      {/* PREMIUM FOOTER */}
      <footer className="premium-footer">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '2.5rem', marginBottom: '4rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.2rem' }}>
                <svg viewBox="0 0 100 100" style={{ width: '22px', height: '22px', display: 'block' }}>
                  <rect x="5" y="5" width="90" height="90" rx="22" fill="#09090b" stroke="var(--color-border)" strokeWidth="1.5" style={{ transition: 'stroke 0.3s ease' }} />
                  <g fill="var(--color-accent)" style={{ transition: 'fill 0.3s ease' }}>
                    <path d="M 25 25 H 35 V 75 H 25 Z" />
                    <rect x="23" y="34" width="14" height="2.5" rx="0.5" fill="#09090b" />
                    <rect x="23" y="47" width="14" height="2.5" rx="0.5" fill="#09090b" />
                    <rect x="23" y="60" width="14" height="2.5" rx="0.5" fill="#09090b" />
                    <circle cx="27" cy="35.25" r="0.75" fill="#10b981" />
                    <circle cx="27" cy="48.25" r="0.75" fill="#10b981" />
                    <circle cx="27" cy="61.25" r="0.75" fill="#10b981" />
                    <path d="M 35 25 H 72 L 64 35 H 35 Z" />
                    <path d="M 35 44 H 56 L 50 52 H 35 Z" />
                    <circle cx="62" cy="48" r="2.5" />
                    <circle cx="70" cy="30" r="1.5" opacity="0.7" />
                  </g>
                </svg>
                <span style={{ fontFamily: 'var(--font-hero-header)', fontSize: '1.15rem', fontWeight: 'bold', letterSpacing: '0.05em', transition: 'font-family var(--animation-default)' }}>
                  FELLYPE ROSA
                </span>
              </div>
              <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', maxWidth: '300px', transition: 'color var(--animation-default)' }}>
                Engenharia de infraestrutura de TI resiliente, redes seguras 24x7 e automações inteligentes.
              </p>
            </div>

            <div className="footer-columns">
              <div>
                <h4 style={{ color: 'var(--color-text-primary)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1.5rem', transition: 'color var(--animation-default)' }}>Navegação</h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.75rem' }}>
                  <li><a href="#sobre" style={{ color: 'var(--color-text-secondary)' }} onMouseOver={e => e.currentTarget.style.color = 'var(--color-accent)'} onMouseOut={e => e.currentTarget.style.color = 'var(--color-text-secondary)'}>Sobre</a></li>
                  <li><a href="#habilidades" style={{ color: 'var(--color-text-secondary)' }} onMouseOver={e => e.currentTarget.style.color = 'var(--color-accent)'} onMouseOut={e => e.currentTarget.style.color = 'var(--color-text-secondary)'}>Habilidades</a></li>
                  <li><a href="#experiencia" style={{ color: 'var(--color-text-secondary)' }} onMouseOver={e => e.currentTarget.style.color = 'var(--color-accent)'} onMouseOut={e => e.currentTarget.style.color = 'var(--color-text-secondary)'}>Trajetória</a></li>
                  <li><a href="#galeria" style={{ color: 'var(--color-text-secondary)' }} onMouseOver={e => e.currentTarget.style.color = 'var(--color-accent)'} onMouseOut={e => e.currentTarget.style.color = 'var(--color-text-secondary)'}>Momentos</a></li>
                </ul>
              </div>

              <div>
                <h4 style={{ color: 'var(--color-text-primary)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1.5rem', transition: 'color var(--animation-default)' }}>Contato</h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.75rem' }}>
                  <li><a href="mailto:fellypedarosa@icloud.com" style={{ color: 'var(--color-text-secondary)' }} onMouseOver={e => e.currentTarget.style.color = 'var(--color-accent)'} onMouseOut={e => e.currentTarget.style.color = 'var(--color-text-secondary)'}>fellypedarosa@icloud.com</a></li>
                  <li><a href="https://linkedin.com/in/fellyperosa" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-text-secondary)' }} onMouseOver={e => e.currentTarget.style.color = 'var(--color-accent)'} onMouseOut={e => e.currentTarget.style.color = 'var(--color-text-secondary)'}>linkedin.com/in/fellyperosa</a></li>
                  <li><a href="https://github.com/fellypedarosa" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-text-secondary)' }} onMouseOver={e => e.currentTarget.style.color = 'var(--color-accent)'} onMouseOut={e => e.currentTarget.style.color = 'var(--color-text-secondary)'}>github.com/fellypedarosa</a></li>
                  <li><a href="https://wa.me/5551995849770" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-text-secondary)' }} onMouseOver={e => e.currentTarget.style.color = 'var(--color-accent)'} onMouseOut={e => e.currentTarget.style.color = 'var(--color-text-secondary)'}>WhatsApp: +55 (51) 99584-9770</a></li>
                  <li style={{ color: 'var(--color-text-secondary)', transition: 'color var(--animation-default)' }}>Porto Alegre - RS</li>
                </ul>
              </div>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '2rem', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '0.7rem', color: 'var(--color-text-secondary)', transition: 'all var(--animation-default)' }}>
            <span>© {new Date().getFullYear()} - <a href="https://flly.dev.br/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent)', textDecoration: 'none', fontWeight: 'bold' }} onMouseOver={e => e.currentTarget.style.opacity = '0.7'} onMouseOut={e => e.currentTarget.style.opacity = '1'}>flly</a>. Todos os direitos reservados.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
