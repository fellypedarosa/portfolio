import { Activity, Bell, AlertTriangle, CheckCircle, ShieldAlert } from 'lucide-react';

interface ZabbixEvent {
  time: string;
  host: string;
  trigger: string;
  severity: 'Information' | 'Warning' | 'Average' | 'High' | 'Disaster';
  status: 'PROBLEM' | 'RESOLVED' | 'OK';
}

export default function ZabbixWidget() {
  const events: ZabbixEvent[] = [
    { time: '14:22:05', host: 'srv-zeus', trigger: 'Rclone Google Drive backup sync: Successful completion', severity: 'Information', status: 'OK' },
    { time: '13:05:42', host: 'opnsense-gateway', trigger: 'Failover triggered: Primary WAN down. Secondary WAN (Claro) active', severity: 'Average', status: 'RESOLVED' },
    { time: '10:14:18', host: 'switch-hmed-02', trigger: 'ARP Storm storm/loop detected and mitigated at base base HMED', severity: 'High', status: 'RESOLVED' },
    { time: '08:00:00', host: 'srv-zeus-raid', trigger: 'RAID 1 database array: S.M.A.R.T integrity check successful', severity: 'Information', status: 'OK' },
    { time: 'Ontem', host: 'pbx-asterisk-transul', trigger: 'SIP Trunk registration status: Stability rate 99.98%', severity: 'Information', status: 'OK' },
    { time: '2 dias atrás', host: 'srv-conceicao-sw01', trigger: 'Interface ge-0/0/24 link flap resolved', severity: 'Warning', status: 'RESOLVED' }
  ];

  const getSeverityStyle = (severity: string) => {
    switch (severity) {
      case 'Disaster': return { color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.3)', bg: 'rgba(239, 68, 68, 0.05)' };
      case 'High': return { color: '#f97316', border: '1px solid rgba(249, 115, 22, 0.3)', bg: 'rgba(249, 115, 22, 0.05)' };
      case 'Average': return { color: '#eab308', border: '1px solid rgba(234, 179, 8, 0.3)', bg: 'rgba(234, 179, 8, 0.05)' };
      case 'Warning': return { color: '#3b82f6', border: '1px solid rgba(59, 130, 246, 0.3)', bg: 'rgba(59, 130, 246, 0.05)' };
      default: return { color: '#10b981', border: '1px solid rgba(16, 185, 129, 0.15)', bg: 'rgba(16, 185, 129, 0.03)' };
    }
  };

  return (
    <div className="glass-card flex flex-col h-full animate-fade-in" style={{ padding: '24px' }}>
      {/* Cabeçalho */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Activity size={20} style={{ color: 'var(--color-accent)', transition: 'color var(--animation-default)' }} />
          <div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: '#f4f4f6' }}>Zabbix Enterprise Alarms</h3>
            <p style={{ fontSize: '0.75rem', color: '#a1a1aa' }}>Monitoramento Ativo de Infraestrutura // Redes Transul & Lab</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <span className="badge" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Bell size={10} /> 24 Hosts Ativos
          </span>
        </div>
      </div>

      {/* Grid de Métricas Rápidas */}
      <div className="zabbix-metrics-grid">
        <div style={{ padding: '12px', background: 'rgba(16,185,129,0.03)', border: '1px solid rgba(16,185,129,0.15)', borderRadius: '4px', textAlign: 'center' }}>
          <div style={{ fontSize: '0.65rem', color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Sem Problemas</div>
          <div style={{ fontSize: '1.2rem', color: '#10b981', fontWeight: 'bold', fontFamily: 'monospace', marginTop: '4px' }}>24 / 24 OK</div>
        </div>
        <div style={{ padding: '12px', background: 'rgba(230,0,0,0.03)', border: '1px solid var(--color-border)', borderRadius: '4px', textAlign: 'center', transition: 'border-color var(--animation-default)' }}>
          <div style={{ fontSize: '0.65rem', color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Média de Latência</div>
          <div style={{ fontSize: '1.2rem', color: 'var(--color-accent)', fontWeight: 'bold', fontFamily: 'monospace', marginTop: '4px', transition: 'color var(--animation-default)' }}>4ms</div>
        </div>
        <div style={{ padding: '12px', background: 'rgba(230,0,0,0.03)', border: '1px solid var(--color-border)', borderRadius: '4px', textAlign: 'center', transition: 'border-color var(--animation-default)' }}>
          <div style={{ fontSize: '0.65rem', color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Firewall Hardening</div>
          <div style={{ fontSize: '1.2rem', color: '#fff', fontWeight: 'bold', fontFamily: 'monospace', marginTop: '4px' }}>NÍVEL EXTREMO</div>
        </div>
      </div>

      {/* Lista de Alertas / Eventos */}
      <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {events.map((e, index) => {
          const style = getSeverityStyle(e.severity);
          return (
            <div
              key={index}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '12px 16px',
                borderRadius: '6px',
                background: style.bg,
                border: style.border,
                fontSize: '0.8rem',
                fontFamily: 'monospace',
                gap: '8px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: '1 1 0', minWidth: 0 }}>
                {e.status === 'OK' || e.status === 'RESOLVED' ? (
                  <CheckCircle size={14} style={{ color: '#10b981', flexShrink: 0 }} />
                ) : (
                  <AlertTriangle size={14} style={{ color: style.color, flexShrink: 0 }} />
                )}
                <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  <span style={{ color: '#71717a', marginRight: '6px' }}>[{e.host}]</span>
                  <span style={{ color: '#f4f4f6' }}>{e.trigger}</span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                <span style={{ fontSize: '0.7rem', color: '#71717a' }}>{e.time}</span>
                <span
                  style={{
                    padding: '2px 8px',
                    borderRadius: '4px',
                    fontSize: '0.65rem',
                    fontWeight: 'bold',
                    backgroundColor: e.status === 'OK' || e.status === 'RESOLVED' ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
                    color: e.status === 'OK' || e.status === 'RESOLVED' ? '#10b981' : style.color,
                    border: e.status === 'OK' || e.status === 'RESOLVED' ? '1px solid rgba(16,185,129,0.2)' : style.border,
                    whiteSpace: 'nowrap'
                  }}
                >
                  {e.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer do Widget */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '16px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '16px', fontSize: '0.75rem', color: '#71717a' }}>
        <ShieldAlert size={12} style={{ color: 'var(--color-accent)', transition: 'color var(--animation-default)' }} />
        <span>OPNsense IPS/IDS ativo: 412 tentativas de intrusão bloqueadas hoje.</span>
      </div>
    </div>
  );
}
