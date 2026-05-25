import { useState, useEffect } from 'react';
import { Layers, Server, Cpu, Database, Network } from 'lucide-react';

interface Container {
  name: string;
  image: string;
  ports: string;
  status: string;
  cpu: number;
  ram: string;
  uptime: string;
}

export default function DockerDashboard() {
  const [containers, setContainers] = useState<Container[]>([
    { name: 'srv-zeus-nginx-proxy', image: 'nginx:alpine-luxury', ports: '8094->80, 8091->80', status: 'healthy', cpu: 0.8, ram: '24.2 MB', uptime: '12 dias' },
    { name: 'daedalus-mcp-server', image: 'fellype/daedalus-obsidian-mcp:v2.1', ports: '3020/tcp', status: 'healthy', cpu: 1.2, ram: '115.8 MB', uptime: '12 dias' },
    { name: 'zabbix-monitoring-server', image: 'zabbix/zabbix-server-mysql:ubuntu-6.4', ports: '10051/tcp', status: 'healthy', cpu: 2.4, ram: '342.1 MB', uptime: '24 dias' },
    { name: 'vigia-motion-detector', image: 'fellype/vigia-vision-backend:latest', ports: '5000->5000', status: 'healthy', cpu: 4.5, ram: '198.4 MB', uptime: '12 dias' },
    { name: 'gitlab-ci-cd-server', image: 'gitlab/gitlab-ce:latest-gold', ports: '2222->22, 8920->8929', status: 'healthy', cpu: 1.8, ram: '3.4 GB', uptime: '3 dias' },
    { name: 'n8n-automation-engine', image: 'n8nio/n8n:latest', ports: '5678->5678', status: 'healthy', cpu: 0.5, ram: '280.5 MB', uptime: '12 dias' },
    { name: 'evolution-whatsapp-api', image: 'evoapicloud/evolution-api:v2.3', ports: '8080/tcp', status: 'healthy', cpu: 0.2, ram: '142.0 MB', uptime: '8 horas' },
    { name: 'chatwoot-support-crm', image: 'chatwoot/chatwoot:v4.12', ports: '3000/tcp', status: 'healthy', cpu: 0.9, ram: '512.2 MB', uptime: '12 dias' }
  ]);

  useEffect(() => {
    // Simula flutuações realistas de CPU em tempo real
    const interval = setInterval(() => {
      setContainers(prev =>
        prev.map(c => {
          const baseCpu = c.name === 'vigia-motion-detector' ? 4.2 : c.name === 'zabbix-monitoring-server' ? 2.2 : 0.8;
          const fluctuation = (Math.random() - 0.5) * 0.4;
          return {
            ...c,
            cpu: Math.max(0.1, parseFloat((baseCpu + fluctuation).toFixed(1)))
          };
        })
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-card flex flex-col h-full animate-fade-in" style={{ padding: '24px' }}>
      {/* Cabeçalho */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Layers size={20} style={{ color: 'var(--color-accent)', transition: 'color var(--animation-default)' }} />
          <div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: '#f4f4f6' }}>Portainer Stack Monitor</h3>
            <p style={{ fontSize: '0.75rem', color: '#a1a1aa' }}>srv-zeus.flly.dev.br // Docker Daemon</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <span className="badge" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Server size={10} /> 8 Containers
          </span>
          <span className="badge" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Network size={10} /> network: site (bridge)
          </span>
        </div>
      </div>

      {/* Lista de Containers */}
      <div style={{ flexGrow: 1, overflowX: 'auto' }}>
        <table style={{ width: '100%', minWidth: '550px', borderCollapse: 'collapse', fontSize: '0.8rem', fontFamily: 'monospace' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', color: '#71717a', textAlign: 'left' }}>
              <th style={{ padding: '10px 8px' }}>CONTAINER</th>
              <th style={{ padding: '10px 8px' }}>STATUS</th>
              <th style={{ padding: '10px 8px' }}>PORTS</th>
              <th style={{ padding: '10px 8px', textAlign: 'right' }}>CPU</th>
              <th style={{ padding: '10px 8px', textAlign: 'right' }}>RAM</th>
            </tr>
          </thead>
          <tbody>
            {containers.map((c, i) => (
              <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)', color: '#a1a1aa' }}>
                <td style={{ padding: '12px 8px' }}>
                  <div style={{ color: '#f4f4f6', fontWeight: 'bold' }}>{c.name}</div>
                  <div style={{ fontSize: '0.7rem', color: '#71717a' }}>{c.image}</div>
                </td>
                <td style={{ padding: '12px 8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span className="pulse-indicator" style={{ width: '6px', height: '6px' }}></span>
                    <span style={{ fontSize: '0.75rem', color: '#10b981' }}>{c.status}</span>
                  </div>
                  <div style={{ fontSize: '0.7rem', color: '#71717a' }}>Up {c.uptime}</div>
                </td>
                <td style={{ padding: '12px 8px', color: '#71717a' }}>
                  {c.ports}
                </td>
                <td style={{ padding: '12px 8px', textAlign: 'right', color: '#10b981' }}>
                  {c.cpu}%
                </td>
                <td style={{ padding: '12px 8px', textAlign: 'right', color: '#fff' }}>
                  {c.ram}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer do Widget */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '16px', fontSize: '0.75rem', color: '#71717a' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Cpu size={12} style={{ color: 'var(--color-accent)', transition: 'color var(--animation-default)' }} />
          <span>Docker CPU Load: 12.3% // Total RAM: 5.6 GB / 16.0 GB</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Database size={12} style={{ color: 'var(--color-accent)', transition: 'color var(--animation-default)' }} />
          <span>Storage: 2x 500GB RAID 1 (Active)</span>
        </div>
      </div>
    </div>
  );
}
