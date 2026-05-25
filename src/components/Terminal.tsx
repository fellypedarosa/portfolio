import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TermIcon, Shield, ArrowRight } from 'lucide-react';

interface HistoryItem {
  command: string;
  output: React.ReactNode;
}

export default function Terminal() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [isFocused, setIsFocused] = useState(false);

  const commands: Record<string, () => React.ReactNode> = {
    help: () => (
      <div style={{ paddingLeft: '8px' }}>
        <p style={{ color: 'var(--color-accent)', marginBottom: '4px', transition: 'color var(--animation-default)' }}>Comandos disponíveis:</p>
        <p><span style={{ color: 'var(--color-accent)', transition: 'color var(--animation-default)' }}>about</span> - Resumo profissional e filosofia de TI.</p>
        <p><span style={{ color: 'var(--color-accent)', transition: 'color var(--animation-default)' }}>homelab</span> - Arquitetura de servidores domésticos, RAID 1 e Arch Linux.</p>
        <p><span style={{ color: 'var(--color-accent)', transition: 'color var(--animation-default)' }}>network</span> - Firewalls (OPNsense/pfSense), VPNs e Cloudflare Tunnel.</p>
        <p><span style={{ color: 'var(--color-accent)', transition: 'color var(--animation-default)' }}>vigia</span> - Sistema de visão computacional em Python + OpenCV.</p>
        <p><span style={{ color: 'var(--color-accent)', transition: 'color var(--animation-default)' }}>daedalus</span> - Conexão Obsidian MCP e base de conhecimento.</p>
        <p><span style={{ color: 'var(--color-accent)', transition: 'color var(--animation-default)' }}>hermes</span> - Servidor local de LLMs com Ollama e GPU.</p>
        <p><span style={{ color: 'var(--color-accent)', transition: 'color var(--animation-default)' }}>kokoro</span> - Servidor Text-to-Speech Kokoro TTS por GPU.</p>
        <p><span style={{ color: 'var(--color-accent)', transition: 'color var(--animation-default)' }}>clear</span> - Limpa o terminal.</p>
      </div>
    ),
    about: () => (
      <div style={{ paddingLeft: '8px' }}>
        <p style={{ color: 'var(--color-accent)', fontWeight: 'bold', transition: 'color var(--animation-default)' }}>Fellype Rosa - Analista de TI & Resolvedor de Problemas</p>
        <p style={{ marginTop: '6px' }}>
          Atuo com uma filosofia clara: <span style={{ color: '#fff', fontStyle: 'italic' }}>"O melhor suporte é evitar que os problemas aconteçam."</span>
        </p>
        <p style={{ marginTop: '6px' }}>
          Especialista em infraestrutura e redes com forte bagagem em suporte de alta criticidade (operação médica 24x7 na Transul, setups B2B e área hospitalar no GHC). Desenvolvo automações em Python e PowerShell para converter rotinas reativas em fluxos autônomos.
        </p>
      </div>
    ),
    homelab: () => (
      <div style={{ paddingLeft: '8px' }}>
        <p style={{ color: 'var(--color-accent)', fontWeight: 'bold', transition: 'color var(--animation-default)' }}>--- Fellype's Homelab Specifications ---</p>
        <p><span style={{ color: '#71717a' }}>OS:</span> Ubuntu Server (Projetos & Containers)</p>
        <p><span style={{ color: '#71717a' }}>Client OS:</span> Arch Linux (KDE Plasma on Wayland / Ryzen 5 Vega 8)</p>
        <p><span style={{ color: '#71717a' }}>Armazenamento:</span> 2x HD 500GB em <span style={{ color: '#fff' }}>RAID 1 (Espelhamento)</span> exclusivo para Banco de Dados</p>
        <p><span style={{ color: '#71717a' }}>Backups:</span> HD 1TB dedicado + sincronização automatizada para Google Drive via <span style={{ color: '#fff' }}>Rclone</span></p>
        <p><span style={{ color: '#71717a' }}>Virtualização:</span> Docker / Portainer / Hyper-V</p>
      </div>
    ),
    network: () => (
      <div style={{ paddingLeft: '8px' }}>
        <p style={{ color: 'var(--color-accent)', fontWeight: 'bold', transition: 'color var(--animation-default)' }}>--- Segurança, Firewalls & Conectividade ---</p>
        <p>- Administração integral de firewalls open source: <span style={{ color: '#fff' }}>OPNsense e pfSense</span></p>
        <p>- Resolução de anomalias críticas de rede (mitigação de tempestades ARP, packet storms e loops)</p>
        <p>- VPNs Corporativas (IPsec/OpenVPN) e roteamentos de filiais</p>
        <p>- Exposição segura de microsserviços via <span style={{ color: '#fff' }}>Cloudflare Tunnel</span> & Nginx como proxy reverso</p>
      </div>
    ),
    vigia: () => (
      <div style={{ paddingLeft: '8px' }}>
        <p style={{ color: 'var(--color-accent)', fontWeight: 'bold', transition: 'color var(--animation-default)' }}>--- Projeto VIGIA ---</p>
        <p style={{ color: '#a1a1aa', fontStyle: 'italic' }}>Sistema de monitoramento e detecção de movimento em tempo real.</p>
        <p style={{ marginTop: '6px' }}><span style={{ color: '#71717a' }}>Back-end:</span> Python (Flask)</p>
        <p><span style={{ color: '#71717a' }}>Processamento:</span> OpenCV (Open Source Computer Vision Library)</p>
        <p><span style={{ color: '#71717a' }}>Features:</span> Detecção dinâmica de presença, processamento multithread de streams RTSP e alertas instantâneos de eventos anômalos.</p>
      </div>
    ),
    daedalus: () => (
      <div style={{ paddingLeft: '8px' }}>
        <p style={{ color: 'var(--color-accent)', fontWeight: 'bold', transition: 'color var(--animation-default)' }}>--- Daedalus Obsidian MCP Server ---</p>
        <p style={{ color: '#a1a1aa' }}>Minha base pessoal de conhecimento do Obsidian encapsulada em um Model Context Protocol (MCP) server para agentes inteligentes.</p>
        <p style={{ marginTop: '6px', color: 'var(--color-accent)', transition: 'color var(--animation-default)' }}>[Conexão Estabelecida com Sucesso]</p>
        <p style={{ paddingLeft: '12px' }}><span style={{ color: '#71717a' }}>├──</span> <span style={{ color: '#fff' }}>AI & LLMs</span> (Defensive Programming for Agents, 68 nós de síntese)</p>
        <p style={{ paddingLeft: '12px' }}><span style={{ color: '#71717a' }}>├──</span> <span style={{ color: '#fff' }}>Infrastructure</span> (Container Orchestration, RAID 1, Rclone, FastMCP)</p>
        <p style={{ paddingLeft: '12px' }}><span style={{ color: '#71717a' }}>├──</span> <span style={{ color: '#fff' }}>Computer Science</span> (Cryptography, 203 wikilinks, 17 hub nodes)</p>
        <p style={{ paddingLeft: '12px' }}><span style={{ color: '#71717a' }}>└──</span> <span style={{ color: '#fff' }}>Operating Systems</span> (Linux Boot, Systemd, 61 Akita transcripts)</p>
      </div>
    ),
    hermes: () => (
      <div style={{ paddingLeft: '8px' }}>
        <p style={{ color: 'var(--color-accent)', fontWeight: 'bold', transition: 'color var(--animation-default)' }}>--- Projeto Hermes LLM Inference Server ---</p>
        <p style={{ color: '#a1a1aa', fontStyle: 'italic' }}>LLM inference local rodando modelos de parâmetros em hardware legado com aceleração por GPU.</p>
        <p style={{ marginTop: '6px' }}><span style={{ color: '#71717a' }}>Engine:</span> Ollama (Docker container)</p>
        <p><span style={{ color: '#71717a' }}>Mapeamento de Disco:</span> /mnt/HD/BANCO/hermes/ollama &rarr; /root/.ollama (volumes persistidos)</p>
        <p><span style={{ color: '#71717a' }}>LLM Ativa:</span> qwen:1.8b (portas de rede: API 11434, WebUI 8080)</p>
      </div>
    ),
    kokoro: () => (
      <div style={{ paddingLeft: '8px' }}>
        <p style={{ color: 'var(--color-accent)', fontWeight: 'bold', transition: 'color var(--animation-default)' }}>--- Kokoro TTS Text-to-Speech Engine ---</p>
        <p style={{ color: '#a1a1aa', fontStyle: 'italic' }}>Orquestrador e sintetizador de voz humana local por aceleração GPU CUDA.</p>
        <p style={{ marginTop: '6px' }}><span style={{ color: '#71717a' }}>Arquitetura:</span> FastAPI backend servindo playground web na porta 8880</p>
        <p><span style={{ color: '#71717a' }}>Persistência de Modelos:</span> /mnt/HD/BANCO/kokoro/models (persistent volumes)</p>
        <p><span style={{ color: '#71717a' }}>Capacidades:</span> Geração de voz natural em lote e streaming de áudio assíncrono.</p>
      </div>
    )
  };

  useEffect(() => {
    // Comando inicial de boas-vindas
    setHistory([
      {
        command: 'systeminfo',
        output: (
          <div>
            <p style={{ color: 'var(--color-accent)', fontWeight: 'bold', transition: 'color var(--animation-default)' }}>Fellype Rosa [SSH Terminal Session v1.4]</p>
            <p style={{ color: '#71717a' }}>Conexão efetuada de {window.location.hostname} em {new Date().toLocaleDateString('pt-BR')}</p>
            <p style={{ marginTop: '6px' }}>Digite <span style={{ color: '#fff', fontWeight: 'bold' }}>help</span> para visualizar os comandos de infraestrutura disponíveis.</p>
          </div>
        )
      }
    ]);
  }, []);

  useEffect(() => {
    // Rolagem automática interna do terminal sem afetar a página principal
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [history]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const trimmedInput = input.trim().toLowerCase();
      
      if (trimmedInput === 'clear') {
        setHistory([]);
      } else if (trimmedInput === '') {
        setHistory(prev => [...prev, { command: '', output: null }]);
      } else if (commands[trimmedInput]) {
        setHistory(prev => [
          ...prev,
          { command: input, output: commands[trimmedInput]() }
        ]);
      } else {
        setHistory(prev => [
          ...prev,
          {
            command: input,
            output: (
              <span style={{ color: '#ef4444', paddingLeft: '8px' }}>
                Erro: Comando '{input}' não reconhecido. Digite 'help' para ajuda.
              </span>
            )
          }
        ]);
      }
      setInput('');
    }
  };

  const focusInput = () => {
    inputRef.current?.focus();
  };

  return (
    <div className="terminal-window rounded-lg overflow-hidden flex flex-col h-full animate-fade-in" onClick={focusInput} style={{ border: '1px solid var(--color-border)', transition: 'border-color var(--animation-default)', cursor: 'text' }}>
      {/* Cabeçalho do Terminal */}
      <div className="terminal-header" style={{ background: '#09090b', padding: '12px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div className="terminal-dot" style={{ backgroundColor: '#ef4444', width: '10px', height: '10px', borderRadius: '50%' }}></div>
          <div className="terminal-dot" style={{ backgroundColor: '#f59e0b', width: '10px', height: '10px', borderRadius: '50%' }}></div>
          <div className="terminal-dot" style={{ backgroundColor: 'var(--color-accent)', width: '10px', height: '10px', borderRadius: '50%', transition: 'background-color var(--animation-default)' }}></div>
          <span style={{ fontSize: '0.75rem', color: '#a1a1aa', fontFamily: 'monospace', marginLeft: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <TermIcon size={12} style={{ color: 'var(--color-accent)', transition: 'color var(--animation-default)' }} />
            fellype@portfolio:~
          </span>
        </div>
        <span style={{ fontSize: '0.7rem', color: '#71717a', fontFamily: 'monospace', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Shield size={10} style={{ color: 'var(--color-accent)', transition: 'color var(--animation-default)' }} />
          SECURE CONNECTION
        </span>
      </div>

      {/* Corpo do Terminal */}
      <div ref={bodyRef} className="terminal-body" style={{ flexGrow: 1, padding: '20px', overflowY: 'auto', background: 'rgba(7, 7, 9, 0.96)', height: '360px' }}>
        {history.map((item, index) => (
          <div key={index} style={{ marginBottom: '14px', fontFamily: 'monospace' }}>
            {item.command && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#f4f4f6', marginBottom: '4px' }}>
                <span style={{ color: 'var(--color-accent)', transition: 'color var(--animation-default)' }}>fellype@portfolio:~$</span>
                <span>{item.command}</span>
              </div>
            )}
            <div>{item.output}</div>
          </div>
        ))}
        <div ref={terminalEndRef} />
      </div>

      {/* Input de Comandos */}
      <div style={{ padding: '12px 18px', background: '#09090b', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ color: 'var(--color-accent)', fontFamily: 'monospace', fontSize: '0.85rem', transition: 'color var(--animation-default)' }}>fellype@portfolio:~$</span>
        <div style={{ position: 'relative', flexGrow: 1, display: 'flex', alignItems: 'center' }}>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={isFocused ? "" : "  insira um comando (ex: help, homelab, network)..."}
            style={{
              width: '100%',
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: '#f4f4f6',
              fontFamily: 'monospace',
              fontSize: '0.85rem',
              caretColor: 'var(--color-accent)'
            }}
            autoComplete="off"
            spellCheck="false"
            autoFocus
          />
          {!isFocused && input === '' && (
            <span 
              className="terminal-caret-blink" 
              style={{ 
                position: 'absolute', 
                left: '0', 
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--color-accent)', 
                pointerEvents: 'none',
                fontFamily: 'monospace',
                fontSize: '0.85rem',
                fontWeight: 'bold',
                transition: 'color var(--animation-default)'
              }}
            >
              _
            </span>
          )}
        </div>
        <ArrowRight size={14} style={{ color: '#71717a' }} />
      </div>
    </div>
  );
}
