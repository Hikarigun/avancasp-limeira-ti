import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  FileText,
  Network,
  Printer,
  RefreshCw,
  Terminal,
  XCircle,
  Zap,
} from 'lucide-react';
import { calculateCidr } from '../utils/cidr';

type LabTab = 'cidr' | 'cli' | 'drill' | 'cheatsheet';

interface DrillItem {
  prompt: string;
  answer: string;
  options: string[];
  category: string;
}

const DRILL_ITEMS: DrillItem[] = [
  { category: 'Portas TCP/UDP', prompt: 'Porta padrão do protocolo SSH (acesso remoto seguro):', answer: '22 (TCP)', options: ['21 (TCP)', '22 (TCP)', '23 (TCP)', '25 (TCP)'] },
  { category: 'Portas TCP/UDP', prompt: 'Porta padrão do protocolo DNS:', answer: '53 (UDP/TCP)', options: ['53 (UDP/TCP)', '67/68 (UDP)', '80 (TCP)', '110 (TCP)'] },
  { category: 'Portas TCP/UDP', prompt: 'Portas padrão do protocolo FTP (dados / controle):', answer: '20 e 21 (TCP)', options: ['20 e 21 (TCP)', '22 e 23 (TCP)', '67 e 68 (UDP)', '80 e 443 (TCP)'] },
  { category: 'Portas TCP/UDP', prompt: 'Porta padrão do protocolo HTTPS (Web segura TLS):', answer: '443 (TCP)', options: ['80 (TCP)', '143 (TCP)', '443 (TCP)', '3389 (TCP)'] },
  { category: 'Portas TCP/UDP', prompt: 'Porta padrão do RDP (Área de Trabalho Remota Windows):', answer: '3389 (TCP/UDP)', options: ['161 (UDP)', '443 (TCP)', '587 (TCP)', '3389 (TCP/UDP)'] },
  { category: 'Portas TCP/UDP', prompt: 'Portas padrão do protocolo DHCP (servidor / cliente):', answer: '67 e 68 (UDP)', options: ['20 e 21 (TCP)', '53 (UDP)', '67 e 68 (UDP)', '161 e 162 (UDP)'] },
  { category: 'Portas TCP/UDP', prompt: 'Porta padrão do SMTP tradicional / submissão:', answer: '25 / 587 (TCP)', options: ['25 / 587 (TCP)', '110 (TCP)', '143 (TCP)', '161 (UDP)'] },
  { category: 'Portas TCP/UDP', prompt: 'Porta padrão do IMAP (sem SSL):', answer: '143 (TCP)', options: ['25 (TCP)', '110 (TCP)', '143 (TCP)', '443 (TCP)'] },
  { category: 'Portas TCP/UDP', prompt: 'Porta padrão do POP3 (sem SSL):', answer: '110 (TCP)', options: ['23 (TCP)', '110 (TCP)', '143 (TCP)', '161 (UDP)'] },
  { category: 'Portas TCP/UDP', prompt: 'Porta padrão do Telnet (acesso remoto SEM criptografia):', answer: '23 (TCP)', options: ['21 (TCP)', '22 (TCP)', '23 (TCP)', '25 (TCP)'] },
  { category: 'Modelo OSI', prompt: 'Em qual camada OSI opera o Roteador e o protocolo IP?', answer: 'Camada 3 — Rede', options: ['Camada 1 — Física', 'Camada 2 — Enlace', 'Camada 3 — Rede', 'Camada 4 — Transporte'] },
  { category: 'Modelo OSI', prompt: 'Em qual camada OSI opera o Switch L2, endereço MAC e CRC?', answer: 'Camada 2 — Enlace de Dados', options: ['Camada 1 — Física', 'Camada 2 — Enlace de Dados', 'Camada 3 — Rede', 'Camada 4 — Transporte'] },
  { category: 'Modelo OSI', prompt: 'Em qual camada OSI operam os protocolos TCP e UDP?', answer: 'Camada 4 — Transporte', options: ['Camada 2 — Enlace', 'Camada 3 — Rede', 'Camada 4 — Transporte', 'Camada 5 — Sessão'] },
  { category: 'Modelo OSI', prompt: 'Qual equipamento opera estritamente na Camada 1 (Física)?', answer: 'Hub / Repetidor', options: ['Hub / Repetidor', 'Switch', 'Roteador', 'Proxy HTTP'] },
  { category: 'Comandos CLI', prompt: 'Comando Linux padrão para manipular partições de disco:', answer: 'fdisk', options: ['fdisk', 'ipconfig', 'mkdir', 'pwd'] },
  { category: 'Comandos CLI', prompt: 'Comando CMD Windows para descobrir o IP da máquina:', answer: 'ipconfig', options: ['dir', 'ipconfig', 'fdisk', 'chmod'] },
  { category: 'Comandos CLI', prompt: 'Comando para testar conectividade de rede (ICMP) no Windows e Linux:', answer: 'ping', options: ['ping', 'arp', 'netstat', 'ls'] },
  { category: 'Comandos CLI', prompt: 'No shell Linux, o prompt terminado em `#` indica usuário:', answer: 'root (administrador)', options: ['comum', 'root (administrador)', 'visitante', 'somente leitura'] },
  { category: 'CIDR / Redes', prompt: 'Total de endereços em uma sub-rede IPv4 de prefixo /20:', answer: '4.096 (2¹²)', options: ['1.024 (2¹⁰)', '2.048 (2¹¹)', '4.096 (2¹²)', '256 (2⁸)'] },
  { category: 'CIDR / Redes', prompt: 'Hosts válidos (utilizáveis) em uma sub-rede /26 (64 endereços):', answer: '62 hosts', options: ['30 hosts', '62 hosts', '64 hosts', '126 hosts'] },
  { category: 'Lógica Digital', prompt: 'Qual é a saída da porta XOR (OU Exclusivo) para entradas A=1 e B=1?', answer: '0 (entradas iguais)', options: ['0 (entradas iguais)', '1 (entradas iguais)', '1 (sempre alto)', 'Indefinido'] },
  { category: 'Lógica Digital', prompt: 'Qual dígito HEXADECIMAL corresponde ao bloco binário de 4 bits 1010₂?', answer: 'A (10)', options: ['A (10)', 'B (11)', 'C (12)', 'D (13)'] },
  { category: 'Virtualização', prompt: 'Um hipervisor instalado diretamente sobre o hardware físico (ESXi, Hyper-V, KVM) é:', answer: 'Tipo 1 (Bare-Metal)', options: ['Tipo 1 (Bare-Metal)', 'Tipo 2 (Hosted)', 'Container Docker', 'Snapshot'] },
  { category: 'Estruturas / Git', prompt: 'Política de remoção da Pilha (Stack) e da Fila (Queue), respectivamente:', answer: 'LIFO e FIFO', options: ['FIFO e LIFO', 'LIFO e FIFO', 'LILO e FILO', 'Aleatória e Ordenada'] },
  { category: 'Estruturas / Git', prompt: 'Qual comando Git envia alterações para a área de preparação (staging)?', answer: 'git add', options: ['git init', 'git add', 'git commit', 'git push'] },
  { category: 'Banco de Dados', prompt: 'Porta TCP padrão do SGBD objeto-relacional open source PostgreSQL:', answer: '5432', options: ['1433 (SQL Server)', '3306 (MySQL)', '5432', '1521 (Oracle)'] },
];

const CLI_RESPONSES: Record<string, { output: string; tip: string }> = {
  help: {
    output: `Comandos disponíveis neste simulador (Windows CMD + Linux Bash + Git):
  ipconfig          ipconfig /all       ping 8.8.8.8
  tracert           netstat -an         nslookup limeira.sp.gov.br
  arp -a            sfc /scannow        fdisk -l
  ls -la            pwd                 chmod 755 script.sh
  df -h             ps aux              systemctl status ssh
  ssh admin@srv     git status          git log
  clear`,
    tip: 'Experimente digitar qualquer comando acima ou clicar nos botões de atalho!',
  },
  ipconfig: {
    output: `Configuração de IP do Windows

Adaptador Ethernet Ethernet0:
   Sufixo DNS específico de conexão. . . : limeira.local
   Endereço IPv4. . . . . . . . . . . . : 192.168.10.45
   Máscara de Sub-rede . . . . . . . . . : 255.255.255.0
   Gateway Padrão. . . . . . . . . . . . : 192.168.10.1`,
    tip: 'Caiu em Francisco Morato 2025 (Q32): ipconfig exibe IP, máscara e gateway no Windows!',
  },
  'ipconfig /all': {
    output: `Configuração de IP do Windows
   Nome do host. . . . . . . . . . . . . : SUPORTE-LIMEIRA-04
   Adaptador Ethernet Ethernet0:
   Endereço Físico (MAC) . . . . . . . . : 00-1A-2B-3C-4D-5E
   DHCP Habilitado . . . . . . . . . . . : Sim
   Endereço IPv4 . . . . . . . . . . . . : 192.168.10.45 (Preferencial)
   Máscara de Sub-rede . . . . . . . . . : 255.255.255.0
   Gateway Padrão. . . . . . . . . . . . : 192.168.10.1
   Servidor DHCP . . . . . . . . . . . . : 192.168.10.2
   Servidores DNS. . . . . . . . . . . . : 192.168.10.2 / 8.8.8.8`,
    tip: 'A opção `/all` adiciona o Endereço Físico (MAC), Servidor DHCP e Servidores DNS!',
  },
  ping: {
    output: `Disparando 8.8.8.8 com 32 bytes de dados:
Resposta de 8.8.8.8: bytes=32 tempo=11ms TTL=118
Resposta de 8.8.8.8: bytes=32 tempo=10ms TTL=118
Resposta de 8.8.8.8: bytes=32 tempo=12ms TTL=118
Resposta de 8.8.8.8: bytes=32 tempo=11ms TTL=118

Estatísticas do Ping: Enviados = 4, Recebidos = 4, Perdidos = 0 (0% de perda)`,
    tip: 'Caiu em Potim 2025 (Q21) e Varginha 2025 (Q30)! Usa protocolo ICMP (Camada 3). No Linux, rode `ping -c 4` para limitar a 4 pacotes.',
  },
  tracert: {
    output: `Rastreando a rota para www.limeira.sp.gov.br [200.144.x.x] com no máximo 30 saltos:
  1    <1 ms    <1 ms    <1 ms  192.168.10.1 (gateway local)
  2     5 ms     4 ms     5 ms  10.200.0.1 (backbone ISP)
  3    12 ms    11 ms    12 ms  200.144.x.x (servidor destino)
Rastreamento concluído.`,
    tip: 'No Windows é `tracert`; no Linux é `traceroute`! Mostra cada roteador (salto/hop) no caminho até o destino.',
  },
  netstat: {
    output: `Conexões ativas
  Proto  Endereço local         Endereço externo       Estado
  TCP    0.0.0.0:22             0.0.0.0:0              LISTENING   (SSH)
  TCP    0.0.0.0:80             0.0.0.0:0              LISTENING   (HTTP)
  TCP    0.0.0.0:443            0.0.0.0:0              LISTENING   (HTTPS)
  TCP    0.0.0.0:3389           0.0.0.0:0              LISTENING   (RDP)
  TCP    192.168.10.45:51422    142.250.79.14:443      ESTABLISHED`,
    tip: '`netstat -an` (ou `ss -tuln` no Linux moderno) lista portas abertas e conexões TCP/UDP ativas.',
  },
  nslookup: {
    output: `Servidor:  dns.limeira.local
Address:  192.168.10.2

Não é resposta autoritativa:
Nome:    limeira.sp.gov.br
Address: 187.45.x.x`,
    tip: '`nslookup` consulta servidores DNS (porta 53) para traduzir nomes de domínio em IPs (ou vice-versa).',
  },
  arp: {
    output: `Interface: 192.168.10.45 --- 0x6
  Endereço de Internet   Endereço Físico (MAC)   Tipo
  192.168.10.1           a4-2b-8c-11-90-fe       dinâmico
  192.168.10.2           d8-5e-d3-44-21-0a       dinâmico`,
    tip: '`arp -a` exibe o cache ARP: mapeamento entre endereços IP (Camada 3) e endereços MAC (Camada 2).',
  },
  sfc: {
    output: `Iniciando verificação de fase do sistema.
Verificação 100% concluída.
A Proteção de Recursos do Windows encontrou arquivos corrompidos e os reparou com êxito.`,
    tip: '`sfc /scannow` (System File Checker) verifica e restaura arquivos protegidos corrompidos do Windows.',
  },
  fdisk: {
    output: `Disk /dev/sda: 476.94 GiB, 512110190592 bytes
Disklabel type: gpt
Device       Start        End    Sectors   Size Type
/dev/sda1     2048    1050623    1048576   512M EFI System
/dev/sda2  1050624  999292927  998242304   476G Linux filesystem`,
    tip: 'Caiu em Francisco Morato 2025 (Q39)! `fdisk` é o comando padrão Linux para criar/listar/manipular partições de disco.',
  },
  ls: {
    output: `total 32
drwxr-xr-x 4 root root 4096 Nov 28 08:10 .
drwxr-xr-x 18 root root 4096 Nov 20 09:00 ..
-rw-r--r-- 1 root root  248 Nov 28 08:05 .bashrc
-rwxr-xr-x 1 root root 1420 Nov 28 08:10 backup.sh
-rw-r--r-- 1 root root  812 Nov 27 17:30 relatorio.pdf`,
    tip: '`ls -la` lista arquivos em formato longo (permissões, dono, tamanho) incluindo arquivos ocultos (iniciados por ponto `.`).',
  },
  pwd: {
    output: `/home/suporte`,
    tip: '`pwd` = Print Working Directory (exibe o caminho absoluto do diretório atual no Linux).',
  },
  chmod: {
    output: `Permissões de 'script.sh' alteradas para 0755 (rwxr-xr-x):
  Dono   (7 = 4+2+1): Leitura, Escrita e Execução (rwx)
  Grupo  (5 = 4+0+1): Leitura e Execução (r-x)
  Outros (5 = 4+0+1): Leitura e Execução (r-x)`,
    tip: 'Decore a soma octal do chmod: r=4, w=2, x=1!',
  },
  df: {
    output: `Filesystem      Size  Used Avail Use% Mounted on
/dev/sda2       468G  112G  332G  26% /
/dev/sda1       511M   14M  498M   3% /boot/efi`,
    tip: '`df -h` mostra espaço usado/disponível em partições montadas (em formato legível: GB/MB). Não confunda com `du -sh`, que mede o tamanho de pastas!',
  },
  ps: {
    output: `USER       PID %CPU %MEM STAT COMMAND
root         1  0.0  0.1 Ss   /sbin/init
root       612  0.1  0.4 Ss   sshd: /usr/sbin/sshd -D
mysql      940  1.4  4.2 Ssl  /usr/sbin/mysqld
suporte   2104  0.0  0.1 R+   ps aux`,
    tip: '`ps aux` lista todos os processos ativos e seus PIDs (usados depois com `kill PID` se precisar encerrar um processo travado).',
  },
  systemctl: {
    output: `● ssh.service - OpenBSD Secure Shell server
     Loaded: loaded (/lib/systemd/system/ssh.service; enabled)
     Active: active (running) since Sat 2026-11-28 07:00:02 -03`,
    tip: '`systemctl` controla serviços no Linux moderno (systemd): `status`, `start`, `stop`, `restart`, `enable`.',
  },
  ssh: {
    output: `admin@192.168.10.2's password: ********
Welcome to Ubuntu 22.04.5 LTS (GNU/Linux 5.15.0)
root@srv-limeira:~#  <-- Repare no '#' indicando usuário ROOT!`,
    tip: 'Caiu em Potim 2025 (Q22) e F. Morato (Q33): SSH usa porta TCP 22 criptografada, e o prompt `#` indica superusuário root!',
  },
  git: {
    output: `On branch main
Changes to be committed:
  modified:   src/backup-script.sh

Fluxo essencial Git:
  1. git add <arquivo>       -> envia para Staging (Index)
  2. git commit -m "msg"     -> grava snapshot no repositório LOCAL
  3. git push origin main    -> envia commits ao repositório REMOTO
  4. git pull origin main    -> baixa (fetch) + mescla (merge) do remoto`,
    tip: 'Controle de versão (Git) consta explicitamente nos Conhecimentos Específicos do Edital de Limeira 01/2026 (pág. 92)!',
  },
};

export function LabView() {
  const [tab, setTab] = useState<LabTab>('cidr');

  // CIDR state
  const [ipInput, setIpInput] = useState('172.16.40.15');
  const [prefix, setPrefix] = useState(20);
  const cidrInfo = useMemo(() => calculateCidr(ipInput, prefix), [ipInput, prefix]);

  // CIDR mini-quiz state
  const [quizPrefix, setQuizPrefix] = useState(26);
  const [quizAnswer, setQuizAnswer] = useState('');
  const [quizFeedback, setQuizFeedback] = useState<'idle' | 'ok' | 'err'>('idle');

  // CLI state
  const [cliInput, setCliInput] = useState('');
  const [cliLogs, setCliLogs] = useState<{ cmd: string; output: string; tip?: string }[]>([
    {
      cmd: 'help',
      output: CLI_RESPONSES.help.output,
      tip: 'Simulador didático de comandos Windows CMD & Linux Bash cobrados pela Avança SP.',
    },
  ]);

  // Speed drill state
  const [drillIdx, setDrillIdx] = useState(0);
  const [drillSelected, setDrillSelected] = useState<string | null>(null);
  const [drillScore, setDrillScore] = useState({ hits: 0, total: 0, streak: 0 });

  const runCliCommand = (raw: string) => {
    const cleaned = raw.trim();
    if (!cleaned) return;
    const lower = cleaned.toLowerCase();
    if (lower === 'clear' || lower === 'cls') {
      setCliLogs([]);
      setCliInput('');
      return;
    }

    let match = CLI_RESPONSES[lower];
    if (!match) {
      const firstToken = lower.split(/\s+/)[0];
      match = CLI_RESPONSES[firstToken];
    }

    if (match) {
      setCliLogs((prev) => [...prev, { cmd: cleaned, output: match.output, tip: match.tip }]);
    } else {
      setCliLogs((prev) => [
        ...prev,
        {
          cmd: cleaned,
          output: `Comando '${cleaned}' não reconhecido neste simulador. Digite 'help' para ver os comandos suportados.`,
        },
      ]);
    }
    setCliInput('');
  };

  const checkQuiz = () => {
    const expectedTotal = Math.pow(2, 32 - quizPrefix);
    const num = Number(quizAnswer.replace(/\./g, '').trim());
    setQuizFeedback(num === expectedTotal ? 'ok' : 'err');
  };

  const nextQuiz = () => {
    const pool = [20, 22, 24, 25, 26, 27, 28, 29, 30];
    const next = pool[Math.floor(Math.random() * pool.length)];
    setQuizPrefix(next);
    setQuizAnswer('');
    setQuizFeedback('idle');
  };

  const currentDrill = DRILL_ITEMS[drillIdx % DRILL_ITEMS.length];

  return (
    <div className="space-y-5">
      {/* Sub-navigation */}
      <div className="no-print flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        {(
          [
            { id: 'cidr', label: 'Calculadora & Desafio CIDR', icon: Network },
            { id: 'cli', label: 'Terminal CLI (CMD & Linux)', icon: Terminal },
            { id: 'drill', label: 'Treino Relâmpago (Portas/OSI)', icon: Zap },
            { id: 'cheatsheet', label: 'Cola Definitiva de Véspera', icon: FileText },
          ] as const
        ).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
              tab === id
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>

      {/* TAB 1: CIDR CALCULATOR & QUIZ */}
      {tab === 'cidr' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              Calculadora Interativa de Sub-redes IPv4 / CIDR
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Visualize instantaneamente a máscara, rede, broadcast e fórmulas cobradas em Varginha 2025 (Q28: prefixo /20 = 4.096 endereços!).
            </p>

            {/* Quick Presets */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {[
                { label: 'Varginha Q28 (/20)', ip: '172.16.40.15', p: 20 },
                { label: 'LAN Padrão (/24)', ip: '192.168.1.50', p: 24 },
                { label: 'Sub-rede Setor (/26)', ip: '10.10.20.70', p: 26 },
                { label: 'Sala Servidores (/28)', ip: '192.168.100.18', p: 28 },
                { label: 'Enlace Roteadores (/30)', ip: '10.0.0.5', p: 30 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setIpInput(preset.ip);
                    setPrefix(preset.p);
                  }}
                  className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-indigo-950/60"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Endereço IPv4</label>
                <input
                  type="text"
                  value={ipInput}
                  onChange={(e) => setIpInput(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm font-bold text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">
                  Prefixo CIDR: /{prefix}
                </label>
                <input
                  type="range"
                  min={8}
                  max={30}
                  value={prefix}
                  onChange={(e) => setPrefix(Number(e.target.value))}
                  className="mt-2 w-full accent-indigo-600"
                />
              </div>
            </div>

            {!cidrInfo.valid ? (
              <p className="mt-4 rounded-xl bg-rose-50 p-3 text-xs font-semibold text-rose-700 dark:bg-rose-950/50 dark:text-rose-300">
                {cidrInfo.error}
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {[
                    { k: 'Máscara Decimal', v: cidrInfo.maskDecimal },
                    { k: 'Endereço de Rede', v: `${cidrInfo.networkAddress}/${cidrInfo.prefix}` },
                    { k: 'Broadcast', v: cidrInfo.broadcastAddress },
                    { k: 'Primeiro Host Válido', v: cidrInfo.firstHost },
                    { k: 'Último Host Válido', v: cidrInfo.lastHost },
                    { k: 'Total Endereços (2^h)', v: `${cidrInfo.totalAddresses.toLocaleString('pt-BR')} (2^${cidrInfo.hostBits})` },
                    { k: 'Hosts Válidos (2^h − 2)', v: cidrInfo.usableHosts.toLocaleString('pt-BR') },
                    { k: 'Classe Histórica', v: cidrInfo.ipClass },
                    { k: 'Escopo', v: cidrInfo.privateRangeLabel },
                  ].map((item) => (
                    <div
                      key={item.k}
                      className="rounded-xl border border-slate-100 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-800/60"
                    >
                      <div className="text-[10px] font-semibold uppercase text-slate-500 dark:text-slate-400">
                        {item.k}
                      </div>
                      <div className="mt-0.5 font-mono text-xs font-bold text-slate-900 dark:text-white">{item.v}</div>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl bg-slate-950 p-3.5 font-mono text-[11px] text-slate-200">
                  <div>
                    <span className="text-slate-400">IP Binário:   </span>
                    <span className="text-sky-300">{cidrInfo.ipBinary}</span>
                  </div>
                  <div className="mt-1">
                    <span className="text-slate-400">Máscara Bin.: </span>
                    <span className="text-emerald-300">{cidrInfo.maskBinary}</span>
                  </div>
                  <div className="mt-1 text-[10px] text-slate-400">
                    Bits de Rede (1s): {cidrInfo.prefix} bits | Bits de Host (0s): {cidrInfo.hostBits} bits → Total = 2^{cidrInfo.hostBits} = {cidrInfo.totalAddresses.toLocaleString('pt-BR')}
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* Mini-Desafio CIDR */}
          <section className="rounded-2xl border border-indigo-200 bg-white p-5 shadow-xs lg:col-span-5 dark:border-indigo-900/50 dark:bg-slate-900">
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              Mini-Desafio de Cálculo Mental CIDR
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Treine exatamente o tipo de conta da Questão 28 de Varginha 2025!
            </p>

            <div className="mt-4 rounded-2xl bg-indigo-50/70 p-4 text-center dark:bg-indigo-950/30">
              <p className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                Uma sub-rede IPv4 com prefixo
              </p>
              <p className="my-2 font-mono text-4xl font-extrabold text-indigo-900 dark:text-white">/{quizPrefix}</p>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                abrange quantos endereços IP no <strong>TOTAL</strong>?
              </p>
            </div>

            <div className="mt-4 flex gap-2">
              <input
                type="text"
                value={quizAnswer}
                onChange={(e) => setQuizAnswer(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') checkQuiz();
                }}
                placeholder="Ex: 64, 256, 4096..."
                className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm font-bold outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
              <button
                type="button"
                onClick={checkQuiz}
                className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
              >
                Conferir
              </button>
            </div>

            {quizFeedback !== 'idle' && (
              <div
                className={`mt-3 rounded-xl p-3 text-xs font-semibold ${
                  quizFeedback === 'ok'
                    ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                    : 'bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
                }`}
              >
                {quizFeedback === 'ok' ? 'Correto! ' : 'Quase! '}
                Bits de host = 32 − {quizPrefix} = {32 - quizPrefix}. Total = 2^{32 - quizPrefix} ={' '}
                <strong>{Math.pow(2, 32 - quizPrefix).toLocaleString('pt-BR')} endereços</strong> (e{' '}
                {(Math.pow(2, 32 - quizPrefix) - 2).toLocaleString('pt-BR')} hosts válidos).
              </div>
            )}

            <button
              type="button"
              onClick={nextQuiz}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Sortear Novo Prefixo
            </button>
          </section>
        </div>
      )}

      {/* TAB 2: CLI SIMULATOR */}
      {tab === 'cli' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                Simulador Interativo de Terminal (Windows CMD & Linux Bash)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Clique nos comandos abaixo ou digite no terminal para ver a saída real e a dica de prova da Avança SP.
              </p>
            </div>
          </div>

          {/* Quick command chips */}
          <div className="mb-3 flex flex-wrap gap-1.5">
            {[
              'ipconfig',
              'ipconfig /all',
              'ping 8.8.8.8',
              'tracert',
              'netstat -an',
              'nslookup',
              'arp -a',
              'sfc /scannow',
              'fdisk -l',
              'ls -la',
              'pwd',
              'chmod 755 script.sh',
              'df -h',
              'ps aux',
              'systemctl status ssh',
              'ssh admin@srv',
              'git status',
              'clear',
            ].map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => runCliCommand(cmd)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-700 hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {cmd}
              </button>
            ))}
          </div>

          {/* Terminal Window */}
          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 font-mono text-xs text-slate-100 shadow-inner">
            <div className="flex items-center gap-2 border-b border-slate-800 bg-slate-900 px-4 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              <span className="ml-2 text-[11px] text-slate-400">suporte@limeira-ti:~ (CMD / Bash Sandbox)</span>
            </div>

            <div className="max-h-96 space-y-4 overflow-y-auto p-4">
              {cliLogs.map((log, i) => (
                <div key={i} className="space-y-1">
                  <div className="text-emerald-400">
                    <span className="text-sky-400">suporte@limeira</span>:~$ {log.cmd}
                  </div>
                  <pre className="whitespace-pre-wrap text-slate-200">{log.output}</pre>
                  {log.tip && (
                    <div className="rounded-lg bg-indigo-950/70 px-3 py-1.5 font-sans text-[11px] text-indigo-200">
                      💡 {log.tip}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCliCommand(cliInput);
              }}
              className="flex items-center gap-2 border-t border-slate-800 bg-slate-900/80 px-4 py-2.5"
            >
              <span className="text-emerald-400">$</span>
              <input
                type="text"
                value={cliInput}
                onChange={(e) => setCliInput(e.target.value)}
                placeholder="Digite um comando (ex: ipconfig, ping, fdisk -l, help)..."
                className="flex-1 bg-transparent font-mono text-xs text-white outline-none placeholder:text-slate-500"
              />
              <button
                type="submit"
                className="rounded-lg bg-indigo-600 px-3 py-1 font-sans text-xs font-bold text-white hover:bg-indigo-500"
              >
                Executar
              </button>
            </form>
          </div>
        </section>
      )}

      {/* TAB 3: SPEED DRILL */}
      {tab === 'drill' && (
        <section className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <span className="rounded-lg bg-amber-100 px-2.5 py-1 text-[11px] font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-200">
                {currentDrill.category}
              </span>
              <h2 className="mt-2 text-lg font-extrabold text-slate-900 dark:text-white">
                Treino Relâmpago de Memorização
              </h2>
            </div>
            <div className="text-right font-mono text-xs">
              <div className="font-bold text-emerald-600 dark:text-emerald-400">
                Acertos: {drillScore.hits}/{drillScore.total}
              </div>
              <div className="text-slate-500">Sequência: {drillScore.streak} 🔥</div>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-50 p-5 text-center dark:bg-slate-800/60">
            <p className="text-base font-bold text-slate-900 dark:text-white">{currentDrill.prompt}</p>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {currentDrill.options.map((opt) => {
              const answered = drillSelected !== null;
              const isCorrect = opt === currentDrill.answer;
              const isChosen = opt === drillSelected;
              let cls =
                'border-slate-200 bg-white text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100';
              if (answered) {
                if (isCorrect) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200';
                else if (isChosen) cls = 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200';
                else cls = 'border-slate-200 opacity-50 dark:border-slate-800';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={answered}
                  onClick={() => {
                    setDrillSelected(opt);
                    const ok = opt === currentDrill.answer;
                    setDrillScore((s) => ({
                      hits: s.hits + (ok ? 1 : 0),
                      total: s.total + 1,
                      streak: ok ? s.streak + 1 : 0,
                    }));
                  }}
                  className={`flex items-center justify-between rounded-xl border p-3.5 text-left font-mono text-sm font-bold transition ${cls}`}
                >
                  <span>{opt}</span>
                  {answered && isCorrect && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                  {answered && isChosen && !isCorrect && <XCircle className="h-4 w-4 text-rose-600" />}
                </button>
              );
            })}
          </div>

          {drillSelected !== null && (
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setDrillIdx((i) => (i + 1) % DRILL_ITEMS.length);
                  setDrillSelected(null);
                }}
                className="rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-indigo-700"
              >
                Próximo Desafio →
              </button>
            </div>
          )}
        </section>
      )}

      {/* TAB 4: DEFINITIVE CHEAT SHEET */}
      {tab === 'cheatsheet' && (
        <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4 dark:border-slate-800">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Folha de Cola Definitiva — Revisão de Véspera (Limeira/SP)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Tudo o que mais cai na Avança SP condensado para revisão rápida (pode imprimir em PDF!).
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="no-print inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-800 dark:bg-indigo-600"
            >
              <Printer className="h-4 w-4" />
              Imprimir / Salvar PDF
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
              <h3 className="mb-2 text-sm font-extrabold text-indigo-700 dark:text-indigo-300">
                1. Portas TCP/UDP & Protocolos
              </h3>
              <ul className="space-y-1 font-mono text-xs text-slate-700 dark:text-slate-200">
                <li><strong>20/21 TCP:</strong> FTP (20 dados, 21 controle)</li>
                <li><strong>22 TCP:</strong> SSH (remoto seguro) / SFTP</li>
                <li><strong>23 TCP:</strong> Telnet (remoto SEM criptografia)</li>
                <li><strong>25 / 587 TCP:</strong> SMTP (ENVIO de e-mail)</li>
                <li><strong>53 UDP/TCP:</strong> DNS (nome ↔ IP)</li>
                <li><strong>67 / 68 UDP:</strong> DHCP (IP automático)</li>
                <li><strong>80 / 443 TCP:</strong> HTTP / HTTPS (TLS)</li>
                <li><strong>110 / 143 TCP:</strong> POP3 / IMAP (recebimento e-mail)</li>
                <li><strong>161 / 162 UDP:</strong> SNMP (gerenciamento rede)</li>
                <li><strong>3389 TCP/UDP:</strong> RDP (Área de Trabalho Remota)</li>
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
              <h3 className="mb-2 text-sm font-extrabold text-indigo-700 dark:text-indigo-300">
                2. Camadas OSI & Redes
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-200">
                <strong>1→7:</strong> Física (Hub/Bits) · Enlace (Switch/MAC/CRC/Quadros) · Rede (Roteador/IP/ICMP/OSPF/NAT/Pacotes) · Transporte (TCP/UDP/Segmentos) · Sessão · Apresentação · Aplicação.
              </p>
              <p className="mt-2 font-mono text-xs text-slate-700 dark:text-slate-200">
                <strong>RFC 1918 Privados:</strong> 10.0.0.0/8 | 172.16–31/12 | 192.168/16<br />
                <strong>CIDR:</strong> Total = 2^(32−p) | Hosts = 2^(32−p)−2<br />
                /20=4096 · /24=256 · /25=128 · /26=64 · /27=32 · /28=16 · /30=4
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
              <h3 className="mb-2 text-sm font-extrabold text-indigo-700 dark:text-indigo-300">
                3. Comandos Windows & Linux
              </h3>
              <p className="font-mono text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                <strong>CMD:</strong> ipconfig /all · ping · tracert · netstat -an · nslookup · arp -a · sfc /scannow · chkdsk<br />
                <strong>Linux:</strong> $ comum | # root · fdisk (partições) · chmod (r=4,w=2,x=1) · chown · grep · find · df -h (discos) · du -sh (pastas) · ps/top/kill · systemctl · ssh
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
              <h3 className="mb-2 text-sm font-extrabold text-indigo-700 dark:text-indigo-300">
                4. Hardware, Lógica Digital, Virtualização, ITIL & BD/Prog.
              </h3>
              <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                <strong>CPU & Lógica Digital:</strong> UC + ULA + Registradores (Von Neumann = 1 barramento). Portas: AND (1 só em 1,1) · OR (0 só em 0,0) · NAND/NOR (universais) · XOR (1 se entradas ≠). 1 dígito Hex = 4 bits.<br />
                <strong>SO & Virtualização:</strong> Monolítico vs Microkernel · Hypervisor Tipo 1 (Bare-Metal: ESXi/Hyper-V/KVM) vs Tipo 2 (VirtualBox) · Snapshot ≠ Backup.<br />
                <strong>Prog. & Git:</strong> Pilha = LIFO | Fila = FIFO · Java (JVM/Bytecode) vs JS (DOM/===) · Git: add → commit → push | pull = fetch+merge.<br />
                <strong>BD & SQL:</strong> Conceitual (MER/DER) → Lógica (PK/FK/1-3FN) → Física (SGBD: SQL Server 1433, MySQL 3306, PostgreSQL 5432). Trigger NÃO dispara em SELECT!<br />
                <strong>ITIL & Ética:</strong> Incidente (restaurar rápido) vs Problema (causa raiz) · Sigilo, legalidade e registro de chamados.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
              <h3 className="mb-2 text-sm font-extrabold text-blue-700 dark:text-blue-300">
                5. Língua Portuguesa Relâmpago
              </h3>
              <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                <strong>Crase Facultativa:</strong> ATÉ + Possessivo Fem. Sing. (sua) + Nome Próprio Fem. (Paula).<br />
                <strong>Crase Proibida:</strong> verbo, masculino, pronome indefinido/demonstrativo, "a" sing. + plural.<br />
                <strong>Próclise Obrigatória:</strong> não, nunca, jamais, nada, ninguém, que, se, quando.<br />
                <strong>Impessoais (singular):</strong> HAVER (existir) e FAZER (tempo).<br />
                <strong>Verbos:</strong> vir→vier · ver→vir (revir/previr) · pôr→puser (depuser/compusermos).
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
              <h3 className="mb-2 text-sm font-extrabold text-violet-700 dark:text-violet-300">
                6. Matemática, RL & Office/LibreOffice
              </h3>
              <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                <strong>MMC:</strong> encontros periódicos | <strong>MDC:</strong> maior nº de kits sem sobras.<br />
                <strong>Médias & Juros:</strong> Mp = Σ(x·p)/Σp · J = C·i·t | M = C(1+it). <strong>Volume:</strong> V = c·l·h (1 m³ = 1.000 L).<br />
                <strong>Lógica & Sequências:</strong> ~(P→Q) ≡ P ∧ ~Q (MANÉ) | (P→Q) ≡ (~Q→~P) ≡ (~P ∨ Q) · Ciclo: resto da divisão!<br />
                <strong>Word PT-BR vs Writer:</strong> Word Ctrl+B Salvar · Ctrl+End Fim · Ctrl+T Tudo (Writer: Ctrl+S Salvar, Ctrl+B Negrito).<br />
                <strong>Excel/Calc:</strong> ARRUMAR(texto) · SE · PROCV · `:` até vs `;` e · `$A$1` absoluto · Extensões: .docx/.odt, .xlsx/.ods.
              </p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
