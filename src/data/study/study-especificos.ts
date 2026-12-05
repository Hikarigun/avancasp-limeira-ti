import type { StudyModule } from '../../types';

export const STUDY_MODULES_ESPECIFICOS: StudyModule[] = [
  {
    id: 'esp-arquitetura-hw',
    subject: 'especificos',
    order: 11,
    title: 'Hardware, Arquitetura de Computadores e Lógica Digital',
    shortTitle: 'Hardware & Lógica Digital',
    subtitle: 'Von Neumann vs Harvard, UCP (UC/ULA/Registradores), barramentos, clock, memórias, BIOS/UEFI, RAID, portas lógicas e binário/hex.',
    incidence: 'Altíssima',
    estimatedMinutes: 55,
    avancaSpProfile:
      'Altíssima cobrança em Francisco Morato (Q21–23) e Varginha (Q21, Q25, Q26, Q31, Q33), além da menção expressa a "arquitetura de computadores e lógica digital" no Edital Oficial de Limeira 01/2026 (pág. 91)!',
    keyTakeaways: [
      'UCP/CPU = Unidade de Controle (UC) + Unidade Lógica e Aritmética (ULA) + Registradores (NÃO confundir com Kernel ou Sistema de Arquivos!).',
      'Arquitetura de Von Neumann: instruções e dados compartilham a MESMA memória e o MESMO barramento externo.',
      'Linhas de barramento (Stallings): Dedicadas (função fixa) ou Multiplexadas (compartilham dados e endereços em tempos distintos).',
      'Hierarquia de memórias (+rápida/cara/menor -> +lenta/barata/maior): Registradores → Cache L1/L2/L3 (SRAM) → RAM (DRAM) → SSD NVMe → SSD SATA → HDD.',
      'Lógica Digital: AND (1 só em 1,1), OR (0 só em 0,0), NOT (inverte), NAND/NOR (portas universais), XOR (1 quando entradas são diferentes); cada dígito Hexadecimal = 4 bits.',
    ],
    sections: [
      {
        title: '1. Arquitetura de Von Neumann vs. Harvard e UCP (CPU)',
        body: `• Arquitetura de Von Neumann (caiu em Varginha Q31!): caracteriza-se por programa armazenado em memória e um ÚNICO barramento externo compartilhado entre dados e endereços/instruções — o que gera o "gargalo de Von Neumann".
• Arquitetura Harvard: possui memórias e barramentos SEPARADOS para instruções e dados (muito usada em microcontroladores e nas caches L1i/L1d internas dos processadores modernos).
• Componentes internos da UCP/CPU (caiu em Varginha Q21 e Q25!):
  — Unidade de Controle (UC): busca, decodifica/interpreta instruções e coordena o fluxo de sinais entre todos os componentes.
  — Unidade Lógica e Aritmética (ULA / ALU): executa cálculos aritméticos (+, −, ×, ÷) e lógicos (AND, OR, NOT, comparações).
  — Registradores: pequenas memórias ultrarrápidas dentro da CPU (PC = Program Counter, IR = Instruction Register, Acumulador).
• Ciclo de Instrução da UCP (caiu em F. Morato Q22!):
  1) Buscar instrução (Fetch) -> 2) Interpretar/Decodificar a instrução (Decode — determina qual ação executar!) -> 3) Obter dados -> 4) Processar dados -> 5) Gravar dados.
• Clock (caiu em Varginha Q33!): circuito oscilante (cristal) que sincroniza o ritmo das operações e define a frequência em Hertz (MHz / GHz).`,
        callout: {
          type: 'trap',
          title: 'Pegadinha de Varginha 2025 (Q25)',
          text: 'Kernel e Sistema de Arquivos são partes do SISTEMA OPERACIONAL (software), e NÃO componentes da CPU (hardware)! Na CPU existem apenas Registradores, UC, ULA e Cache.',
        },
      },
      {
        title: '2. Placa-Mãe, Chipset, Barramentos e BIOS/UEFI',
        body: `• Placa-mãe (Motherboard — caiu em F. Morato Q23!): circuito impresso principal cuja função é integrar processador, memória, armazenamento e periféricos com desempenho e confiabilidade.
• Barramentos (Buses):
  — Quanto à função: Barramento de Dados (bidirecional), Barramento de Endereços (unidirecional CPU->memória) e Barramento de Controle.
  — Quanto ao projeto das linhas (Stallings — caiu em Varginha Q26!):
    * Dedicado: linha exclusiva para uma única função (ex.: só dados ou só endereços).
    * Multiplexado: mesma linha usada em momentos diferentes para endereços e dados (economiza pinos, mas reduz paralelismo).
  — Expansão moderna: PCI Express (PCIe x1, x4, x8, x16), M.2 (NVMe usa linhas PCIe; muito mais rápido que SATA III de 6 Gbps!).
• BIOS vs. UEFI:
  — BIOS (legado): modo 16 bits, interface texto, tabela de partição MBR (limite 2 TB e 4 partições primárias).
  — UEFI (moderno): modo 32/64 bits, interface gráfica com mouse, suporte a GPT (discos > 2 TB e até 128 partições no Windows), inicialização mais rápida e Secure Boot (impede rootkits no boot).`,
      },
      {
        title: '3. Memórias, Armazenamento e RAID',
        body: 'Compare os tipos de memórias e níveis de RAID cobrados em cargos técnicos:',
        table: {
          headers: ['Tipo / Nível', 'Volátil?', 'Características-Chave para a Prova'],
          rows: [
            ['Cache (SRAM)', 'Sim', 'Estática (flip-flops), sem refresh, caríssima, embutida na CPU (L1 mais rápida/menor -> L2 -> L3).'],
            ['RAM (DRAM / DDR4 / DDR5)', 'Sim', 'Dinâmica (capacitores, precisa de refresh). Memória principal onde rodam SO e programas ativos.'],
            ['ROM / Flash (EEPROM)', 'Não', 'Não volátil. Armazena firmware (BIOS/UEFI). Memória Flash (NAND) é base de SSDs e pendrives.'],
            ['SSD NVMe vs SATA vs HDD', 'Não', 'HDD = discos magnéticos mecânicos (lento, sensível a impacto). SSD SATA = até ~550 MB/s. SSD NVMe (PCIe) = milhares de MB/s.'],
            ['RAID 0 (Striping)', '—', 'Mín. 2 discos. Divide dados -> MÁXIMO desempenho, 100% capacidade, ZERO tolerância a falhas!'],
            ['RAID 1 (Mirroring)', '—', 'Mín. 2 discos. Espelhamento completo -> alta redundância, aproveita 50% da capacidade total.'],
            ['RAID 5 (Striping + Paridade)', '—', 'Mín. 3 discos. Paridade distribuída -> suporta falha de 1 disco; capacidade útil = (N−1) discos.'],
            ['RAID 10 (1+0)', '—', 'Mín. 4 discos. Combina espelhamento + striping -> ótimo desempenho e redundância (50% útil).'],
          ],
        },
      },
      {
        title: '4. Classificação de Computadores',
        body: `• Supercomputador (caiu em F. Morato Q21!): altíssimo poder de processamento e enorme memória para cálculos científicos intensivos (clima, genômica, física).
• Mainframe: altíssima confiabilidade, disponibilidade e processamento de transações em massa (bancos, grandes governos).
• Servidor: computador dedicado a fornecer serviços (arquivos, web, banco de dados, AD) em rede.
• Cluster: conjunto de computadores interligados trabalhando coordenadamente como se fossem um único sistema (alta disponibilidade ou alto desempenho).
• Microcontrolador: sistema embarcado compacto em um único chip (CPU + memória + E/S) para automação específica.`,
      },
      {
        title: '5. Lógica Digital, Portas Lógicas e Sistemas Numéricos (Edital Limeira!)',
        body: `O Edital Oficial de Limeira 01/2026 (pág. 91) prevê expressamente "arquitetura de computadores e lógica digital". Domine as 6 portas lógicas digitais e as conversões entre bases numéricas:`,
        table: {
          headers: ['Porta Lógica', 'Expressão', '0, 0', '0, 1', '1, 0', '1, 1', 'Regra Rápida'],
          rows: [
            ['AND (E)', 'A · B', '0', '0', '0', '1', 'Saída 1 SOMENTE se todas as entradas forem 1.'],
            ['OR (OU)', 'A + B', '0', '1', '1', '1', 'Saída 0 SOMENTE se todas as entradas forem 0.'],
            ['NOT (Inversor)', 'Ā (1 entrada)', '0→1', '1→0', '—', '—', 'Inverte o bit de entrada.'],
            ['NAND (NÃO-E)', '¬(A · B)', '1', '1', '1', '0', 'Inverso da AND — PORTA UNIVERSAL!'],
            ['NOR (NÃO-OU)', '¬(A + B)', '1', '0', '0', '0', 'Inverso da OR — PORTA UNIVERSAL!'],
            ['XOR (OU Exclusivo)', 'A ⊕ B', '0', '1', '1', '0', 'Saída 1 SOMENTE quando as entradas são DIFERENTES.'],
          ],
        },
        callout: {
          type: 'mnemonic',
          title: 'Conversão Relâmpago Binário ↔ Decimal ↔ Hexadecimal',
          text: '• Pesos de 8 bits: 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1. Ex.: 10101101₂ = 128+32+8+4+1 = 173₁₀.\n• Para Hexadecimal (base 16: 0–9 e A=10..F=15), divida o binário em blocos de 4 bits (nibbles): 1010 = A (10) e 1101 = D (13) → AD₁₆! Teoremas de De Morgan digitais: ¬(A·B) = Ā + B̄ e ¬(A+B) = Ā · B̄.',
        },
      },
    ],
  },

  {
    id: 'esp-manutencao-perifericos',
    subject: 'especificos',
    order: 12,
    title: 'Montagem, Manutenção Preventiva/Corretiva e Periféricos',
    shortTitle: 'Manutenção & Periféricos',
    subtitle: 'Preventiva vs corretiva vs preditiva, bancada, ESD, POST, diagnóstico de falhas, drivers, impressoras e nobreaks.',
    incidence: 'Altíssima',
    estimatedMinutes: 35,
    avancaSpProfile:
      'Essencial para o cargo de Técnico de Suporte em Informática! Em Francisco Morato caíram 4 questões seguidas (Q24, Q25, Q26, Q27) sobre manutenção preventiva, drivers, ferramentas de bancada e OCR/Scanner.',
    keyTakeaways: [
      'Preventiva = age ANTES da falha (limpeza de poeira, troca de pasta térmica, updates, backups). Corretiva = age DEPOIS da falha para consertar. Preditiva = monitora indicadores (SMART, temperatura) para prever falhas.',
      'Driver = programa do fabricante que permite ao SO controlar um hardware específico.',
      'ESD (Descarga Eletrostática): use pulseira antiestática aterrada e segure placas pelas bordas!',
      'OCR (Optical Character Recognition) potencializa o Scanner, convertendo imagem digitalizada em texto editável.',
    ],
    sections: [
      {
        title: '1. Tipos de Manutenção e Ferramentas de Bancada',
        body: `• Manutenção Preventiva (F. Morato Q24): executada periodicamente para EVITAR defeitos futuros (limpeza física interna para remover poeira, troca de pasta térmica, checagem de coolers, verificação de cabos, atualização de antivírus/SO).
• Manutenção Corretiva: executada APÓS a ocorrência do defeito para restaurar o funcionamento (troca de fonte queimada, substituição de RAM defeituosa, formatação após corrupção).
• Manutenção Preditiva: acompanhamento contínuo de parâmetros (saúde S.M.A.R.T. do disco, sensores de temperatura da CPU, logs de erros) para intervir no momento ideal antes da quebra.

• Kit Essencial de Bancada (F. Morato Q26):
  — Multímetro digital (testar tensões da fonte ATX: +3,3V, +5V, +12V, -12V e continuidade).
  — Pulseira antiestática (proteção contra ESD — Descarga Eletrostática).
  — Chaves Phillips/Fenda imantadas ou de precisão, pincel antiestático, álcool isopropílico (evapora rápido sem água!), pasta térmica, pano que não solte fiapos.
  — Cabos de teste conhecidos como bons: Cabo de Força, Cabo SATA, Cabo HDMI/DisplayPort/VGA, cabo de rede UTP + testador de cabos.`,
      },
      {
        title: '2. Diagnóstico Rápido de Falhas (Troubleshooting)',
        body: 'Tabela prática de sintomas vs. causas mais cobradas em provas de suporte técnico:',
        table: {
          headers: ['Sintoma', 'Causas Mais Prováveis', 'Ação Técnica'],
          rows: [
            ['PC não liga nada (nem ventoinha)', 'Fonte queimada, cabo/tomada, chave 115/220V ou botão power.', 'Testar tomada/cabo, medir tensões da fonte com multímetro, testar com outra fonte.'],
            ['Liga, gira cooler, sem vídeo + bipes POST', 'Memória RAM mal encaixada/oxidada ou placa de vídeo.', 'Limpar contatos da RAM (álcool isopropílico/limpa-contatos), testar um pente por vez.'],
            ['Tela Azul (BSOD) / travamentos aleatórios', 'RAM com setores defeituosos, driver incompatível ou SSD/HDD falhando.', 'Rodar Diagnóstico de Memória/MemTest86, verificar drivers/Event Viewer, checar S.M.A.R.T.'],
            ['Desliga sozinho após minutos de uso pesado', 'Superaquecimento da CPU (cooler travado, poeira, pasta térmica ressecada).', 'Monitorar temperaturas na BIOS/UEFI, limpar dissipador e reaplicar pasta térmica.'],
            ['Data e hora resetam ao desligar da tomada', 'Bateria CMOS (CR2032) descarregada na placa-mãe.', 'Substituir bateria CR2032 e reconfigurar data/hora/ordem de boot na BIOS/UEFI.'],
          ],
        },
        callout: {
          type: 'important',
          title: 'Gravidade das Falhas (F. Morato Q24)',
          text: 'Problemas na Fonte de Alimentação têm gravidade ALTA (podem danificar todos os componentes por sobrecarga/oscilação). Problemas na RAM causam travamentos e reinicializações repentinas. Já falha na placa de som normalmente NÃO causa parada total do equipamento.',
        },
      },
      {
        title: '3. Drivers, Periféricos e Proteção Elétrica',
        body: `• Driver (F. Morato Q25): software desenvolvido pelo fabricante do hardware para traduzir comandos entre o sistema operacional e o dispositivo. Plug-and-Play (PnP) detecta e instala drivers automaticamente quando disponíveis.
• Periféricos:
  — Entrada: teclado, mouse, scanner, microfone, webcam, leitor biométrico.
  — Saída: monitor, impressora simples, plotter (desenhos técnicos/plantas de grande formato), caixa de som, projetor.
  — Entrada e Saída (Híbridos): tela touchscreen, impressora multifuncional, placa de rede, pendrive/HD externo.
  — OCR (Optical Character Recognition — F. Morato Q27!): reconhece caracteres em imagens escaneadas, transformando papel digitalizado em texto editável.
• Impressoras:
  — Jato de Tinta: cartuchos líquidos/tanque; baixo custo inicial, menor velocidade.
  — Laser: usa TONER (pó) + cilindro fotossensível + fusor (calor); altíssima velocidade e baixo custo por página para escritórios/prefeituras.
  — Térmica: papel termossensível (cupons, senhas de atendimento, etiquetas); sem tinta/toner.
• Nobreak (UPS) vs. Estabilizador:
  — Nobreak (UPS): possui BATERIA interna — mantém equipamentos ligados na queda de energia (permite salvar arquivos e desligar com segurança). Tipos: Offline/Standby, Interativo e Online de Dupla Conversão (melhor proteção, tempo de transferência zero — ideal para servidores!).`,
      },
    ],
  },

  {
    id: 'esp-so-windows',
    subject: 'especificos',
    order: 13,
    title: 'Sistemas Operacionais, Arquitetura de SO e Windows Admin',
    shortTitle: 'SO & Windows Server/11',
    subtitle: 'Kernel monolítico vs microkernel, processos, NTFS/FAT32, Windows Server/AD/GPO e comandos essenciais do CMD.',
    incidence: 'Altíssima',
    estimatedMinutes: 45,
    avancaSpProfile:
      'Cobrado em TODAS as provas específicas: Francisco Morato (Windows Server, IPCONFIG, Lixeira), Potim (Configurações Wi-Fi Windows 11), Varginha (Núcleo Monolítico — Q36) e Morungaba (Contas de usuário).',
    keyTakeaways: [
      'Núcleo Monolítico: único processo/espaço de endereço em modo núcleo executando todas as funções centrais (alta performance; ex.: Linux). Microkernel: núcleo mínimo + serviços como processos em modo usuário.',
      'NTFS (padrão Windows): suporta permissões ACL, criptografia EFS, compressão, journaling e arquivos > 4 GB (FAT32 limita arquivos a 4 GB!).',
      'Windows Server: Sistema Operacional de Rede com Active Directory (AD DS), Políticas de Grupo (GPO), DNS e DHCP.',
      'Comandos CMD obrigatórios: ipconfig /all, ping, tracert, netstat, nslookup, arp -a, sfc /scannow, chkdsk, tasklist/taskkill.',
    ],
    sections: [
      {
        title: '1. Arquitetura e Fundamentos de Sistemas Operacionais',
        body: `• O Sistema Operacional gerencia hardware (CPU, memória, discos, E/S) e fornece interface entre usuário/aplicativos e máquina.
• Arquiteturas de Kernel (caiu em Varginha Q36!):
  — Núcleo Monolítico: composto por um único grande processo rodando em modo privilegiado (memória segura/núcleo) com todos os serviços centrais (escalonador, memória, drivers, sistema de arquivos). Vantagem: rapidez (sem troca excessiva de mensagens). Desvantagem: uma falha em um driver pode travar todo o SO.
  — Microkernel (Micronúcleo): mantém no núcleo apenas o mínimo indispensável (comunicação IPC, escalonamento básico, memória básica); drivers e sistemas de arquivos rodam como processos independentes em modo usuário (maior isolamento/segurança, porém maior overhead de comunicação).
  — Núcleo Híbrido: combina conceitos (ex.: Windows NT e macOS XNU).
• Processos, Threads e Memória Virtual:
  — Processo: programa em execução com seu próprio espaço de memória.
  — Thread: linha de execução dentro de um processo (compartilham memória do processo).
  — Deadlock (impasse): dois ou mais processos bloqueados esperando recursos que o outro detém.
  — Memória Virtual / Paginação: usa espaço em disco (pagefile.sys no Windows / swap no Linux) para estender a RAM disponível, dividindo memória em páginas fixas.`,
      },
      {
        title: '2. Sistemas de Arquivos (NTFS, FAT32, exFAT, ext4)',
        body: 'Diferenças clássicas cobradas em provas de suporte:',
        table: {
          headers: ['Sistema de Arquivos', 'Sistema Principal', 'Limites e Recursos-Chave'],
          rows: [
            ['NTFS', 'Windows (padrão)', 'Journaling (recuperação contra quedas), permissões granulares (ACL), criptografia (EFS), compactação, arquivos gigantes (> 4 GB).'],
            ['FAT32', 'Pendrives / legado', 'Alta compatibilidade entre SOs, MAS limita cada arquivo individual a no máximo 4 GB e não possui permissões/journaling.'],
            ['exFAT', 'Pendrives / SD modernos', 'Substituto do FAT32 para mídias removíveis: suporta arquivos > 4 GB e funciona em Windows, macOS e Linux.'],
            ['ext4', 'Linux (padrão Ubuntu)', 'Journaling confiável, alto desempenho, suporte a grandes volumes e permissões POSIX (rwx).'],
          ],
        },
      },
      {
        title: '3. Administração Windows 10/11 & Windows Server',
        body: `• Windows Server (F. Morato Q31): Sistema Operacional de Rede (NOS) corporativo.
  — Active Directory Domain Services (AD DS): diretório centralizado que autentica usuários e computadores no domínio (protocolos Kerberos e LDAP).
  — GPO (Group Policy Object): aplica políticas de segurança, mapeamento de unidades, instalação de softwares e restrições em massa para usuários/máquinas do domínio (atualizar manualmente: ` + '`gpupdate /force`' + `).
• Ferramentas Administrativas do Windows (executar via ` + '`Win + R`' + `):
  — ` + '`devmgmt.msc`' + `: Gerenciador de Dispositivos (drivers, conflitos de hardware).
  — ` + '`services.msc`' + `: Serviços do Windows (iniciar/parar/reiniciar Spooler de Impressão, Windows Update etc.).
  — ` + '`eventvwr.msc`' + `: Visualizador de Eventos (logs de erro de sistema, segurança e aplicativos).
  — ` + '`diskmgmt.msc`' + `: Gerenciamento de Disco (partições, letras de unidade, formatação).
  — ` + '`regedit`' + `: Editor do Registro do Windows.
  — ` + '`msconfig`' + `: Configuração do Sistema (inicialização segura, serviços).
  — ` + '`gpedit.msc`' + `: Editor de Política de Grupo Local.`,
      },
      {
        title: '4. Comandos Essenciais do Prompt de Comando (CMD) no Windows',
        body: 'Decorando esta tabela você acerta qualquer questão de linha de comando Windows:',
        code: {
          label: 'CMD — Comandos Campeões de Prova',
          content: `ipconfig                 # Mostra IP, máscara e gateway das interfaces
ipconfig /all            # Mostra tudo: IP, MAC (endereço físico), DNS, DHCP
ipconfig /release        # Libera o endereço IP obtido via DHCP
ipconfig /renew          # Solicita novo endereço IP ao servidor DHCP
ipconfig /flushdns       # Limpa o cache local de resolução DNS
ping 8.8.8.8             # Testa conectividade e latência (ICMP)
tracert google.com       # Rastreia cada salto (roteador) até o destino
nslookup limeira.sp.gov.br # Consulta registros DNS (nome <-> IP)
netstat -an              # Lista conexões de rede ativas e portas abertas
arp -a                   # Exibe a tabela ARP (mapeamento IP -> MAC)
sfc /scannow             # Verifica e repara arquivos corrompidos do Windows
chkdsk C: /f /r          # Verifica e corrige erros lógicos e setores defeituosos no disco
tasklist / taskkill      # Lista / encerra processos pelo PID ou nome`,
        },
      },
    ],
  },

  {
    id: 'esp-linux-licencas',
    subject: 'especificos',
    order: 14,
    title: 'Linux (Shell, Comandos, Partições) e Licenças de Software',
    shortTitle: 'Linux & Licenças',
    subtitle: 'Hierarquia de diretórios FHS, root vs comum, permissões chmod/chown, fdisk, comandos de rede e modelos de licenciamento.',
    incidence: 'Altíssima',
    estimatedMinutes: 45,
    avancaSpProfile:
      'Tema recorrente e garantido! Caiu em Francisco Morato (Q33 prompt `#`, Q38 licença Proprietária, Q39 `fdisk`) e Potim (Q21 `ping` no Ubuntu 22.04, Q22 `SSH` em servidores Linux).',
    keyTakeaways: [
      'Prompt do shell: `$` = usuário comum; `#` = superusuário `root` (administrador total).',
      'Comando padrão para manipular partições de disco no Linux: `fdisk` (caiu em F. Morato Q39!).',
      'Permissões octais `chmod`: Leitura (r) = 4, Escrita (w) = 2, Execução (x) = 1. Ordem: Dono | Grupo | Outros (ex.: 755 = rwxr-xr-x).',
      'Software Proprietário: pago/fechado, proíbe cópia/modificação/redistribuição. Software Livre (GPL): 4 liberdades (executar, estudar, redistribuir, melhorar).',
    ],
    sections: [
      {
        title: '1. Estrutura de Diretórios Linux (FHS)',
        body: 'No Linux tudo começa na raiz `/` (não existem letras C: ou D:):',
        table: {
          headers: ['Diretório', 'Função Principal'],
          rows: [
            ['/', 'Raiz do sistema de arquivos (origem de toda a árvore).'],
            ['/etc', 'Arquivos de CONFIGURAÇÃO do sistema e serviços (ex.: /etc/passwd, /etc/hosts, /etc/fstab).'],
            ['/home', 'Diretórios pessoais dos usuários comuns (ex.: /home/joao).'],
            ['/root', 'Diretório pessoal exclusivo do superusuário root.'],
            ['/var', 'Arquivos variáveis: LOGS (/var/log), filas de impressão/e-mail, bancos, cache.'],
            ['/dev', 'Arquivos que representam DISPOSITIVOS de hardware (discos /dev/sda, /dev/nvme0n1).'],
            ['/tmp', 'Arquivos temporários (limpos periodicamente).'],
            ['/bin e /sbin', 'Binários/comandos essenciais (sbin = comandos administrativos do sistema).'],
            ['/proc', 'Sistema de arquivos virtual em RAM com informações em tempo real de processos e kernel.'],
          ],
        },
      },
      {
        title: '2. Comandos Linux Indispensáveis (Arquivos, Discos, Processos e Rede)',
        body: 'Estude e pratique estes comandos no nosso Laboratório de Terminal:',
        code: {
          label: 'Linux Bash — Comandos de Alta Incidência',
          content: `# Navegação e Arquivos
pwd                      # Exibe o diretório atual (Print Working Directory)
ls -la                   # Lista arquivos detalhadamente, incluindo ocultos (iniciados por .)
cd /etc                  # Muda de diretório (cd ~ vai para home; cd .. sobe um nível)
mkdir pasta              # Cria diretório  |  rmdir / rm -rf remove
cp origem destino        # Copia arquivos  |  mv move ou renomeia
cat / less / tail -f     # Exibe conteúdo / pagina / acompanha logs em tempo real
grep "erro" /var/log/syslog  # Busca padrões de texto dentro de arquivos
find /home -name "*.pdf" # Procura arquivos no sistema de diretórios

# Permissões e Usuários
chmod 755 script.sh      # Altera permissões (7=rwx dono, 5=r-x grupo, 5=r-x outros)
chown usuario:grupo arq  # Altera o dono e o grupo do arquivo
sudo comando             # Executa um comando com privilégios de root
su -                     # Troca para o usuário root (prompt muda de $ para #)

# Discos, Partições e Processos
fdisk -l                 # Lista / manipula partições de discos rígidos (F. Morato Q39!)
df -h                    # Espaço livre/usado em sistemas de arquivos (partições montadas)
du -sh pasta/            # Espaço ocupado por arquivos/diretórios específicos
mount / umount           # Monta / desmonta partições ou pendrives
ps aux / top / htop      # Lista processos ativos / monitor em tempo real
kill -9 PID              # Força o encerramento de um processo pelo PID
systemctl restart ssh    # Gerencia serviços (systemd: start, stop, restart, status, enable)
apt update && apt upgrade # Atualiza índices e pacotes (Ubuntu/Debian)

# Redes no Linux
ping -c 4 8.8.8.8        # Testa conectividade (Ubuntu/Linux envia infinito sem -c!)
ip addr / ifconfig       # Mostra/configura endereços IP das interfaces
ss -tuln / netstat -tuln # Mostra portas e conexões abertas
traceroute google.com    # Rastreia rota (equivalente ao tracert do Windows)
ssh user@192.168.1.10    # Acesso remoto criptografado (porta 22)`,
        },
        callout: {
          type: 'mnemonic',
          title: 'Permissões `chmod` em 5 Segundos (4-2-1)',
          text: 'r (read/leitura) = 4 | w (write/escrita) = 2 | x (execute/execução) = 1.\n• 7 = 4+2+1 (rwx — total)\n• 6 = 4+2 (rw- — ler e gravar)\n• 5 = 4+1 (r-x — ler e executar)\n• 4 = 4 (r-- — só leitura)\n• 0 = --- (nenhuma). Ex.: `chmod 644` = rw-r--r--.',
        },
      },
      {
        title: '3. Licenças de Software (Caiu em Francisco Morato Q38!)',
        body: 'Domine a diferença entre cada modelo de licenciamento:',
        table: {
          headers: ['Tipo de Licença', 'Definição'],
          rows: [
            ['Proprietário', 'Código fechado, uso condicionado à licença (geralmente paga), proíbe cópia, modificação e redistribuição (ex.: Windows, MS Office).'],
            ['Software Livre (ex.: GPL)', 'Garante as 4 liberdades (executar, estudar/modificar código-fonte, redistribuir cópias e melhorias). A GPL exige "copyleft" (derivados também livres).'],
            ['Open Source (Código Aberto)', 'Código-fonte acessível para inspeção, modificação e redistribuição (licenças como MIT, Apache, BSD, GPL).'],
            ['Freeware', 'Gratuito para uso, porém com código-fonte FECHADO (não permite modificar nem redistribuir livremente).'],
            ['Shareware / Trial', 'Gratuito por tempo limitado ou com recursos reduzidos para avaliação antes da compra.'],
            ['Adware', 'Software gratuito mantido mediante exibição de propagandas/anúncios.'],
          ],
        },
      },
    ],
  },

  {
    id: 'esp-redes-protocolos',
    subject: 'especificos',
    order: 15,
    title: 'Redes: Modelo OSI, TCP/IP, Protocolos, Portas e Conceitos',
    shortTitle: 'Redes, OSI & Protocolos',
    subtitle: 'O assunto Nº 1 em cobrança na Avança SP! 7 camadas OSI, TCP vs UDP, CRC e tabela completa de protocolos e portas.',
    incidence: 'Altíssima',
    estimatedMinutes: 50,
    avancaSpProfile:
      'CAMPEÃO ABSOLUTO DE INCIDÊNCIA! Só nas provas de Francisco Morato, Potim e Varginha foram mais de 18 questões sobre Protocolos (DHCP 2x!, DNS, FTP, SSH, SMTP, Ping), Modelo OSI, Cliente-Servidor, Intranet/Extranet e CRC.',
    keyTakeaways: [
      '7 Camadas OSI (1→7): Física, Enlace, Rede, Transporte, Sessão, Apresentação, Aplicação ("Fui Em Roma Trazer Salame Para Antônio").',
      'TCP = orientado à conexão (3-way handshake), confiável, entrega ordenada (HTTP, HTTPS, SSH, FTP, SMTP). UDP = sem conexão, rápido, sem garantia de entrega (DNS, DHCP, SNMP, VoIP, streaming).',
      'Portas obrigatórias: FTP 20/21, SSH 22, Telnet 23, SMTP 25/587, DNS 53, DHCP 67/68, HTTP 80, POP3 110, IMAP 143, SNMP 161, HTTPS 443, RDP 3389.',
      'CRC (Cyclic Redundancy Check): detecção de erros baseada em códigos cíclicos na camada de Enlace (caiu em Varginha Q34!).',
    ],
    sections: [
      {
        title: '1. Modelo OSI (7 Camadas) vs. Arquitetura TCP/IP (4 Camadas)',
        body: 'Memorize a correspondência entre camadas, unidades de dados (PDUs), protocolos e equipamentos (caiu em Varginha Q29 e Q38!):',
        table: {
          headers: ['# OSI', 'Camada OSI', 'Equiv. TCP/IP', 'PDU', 'Protocolos / Equipamentos'],
          rows: [
            ['7', 'Aplicação', 'Aplicação', 'Dados', 'HTTP, HTTPS, DNS, DHCP, FTP, SSH, SMTP, POP3, IMAP, SNMP'],
            ['6', 'Apresentação', 'Aplicação', 'Dados', 'Criptografia (TLS/SSL), compressão, codificação (JPEG, ASCII, UTF-8)'],
            ['5', 'Sessão', 'Aplicação', 'Dados', 'Abertura, manutenção e sincronização de sessões (NetBIOS, RPC)'],
            ['4', 'Transporte', 'Transporte', 'Segmento / Datagrama', 'TCP (confiável, portas) e UDP (rápido, sem conexão)'],
            ['3', 'Rede', 'Internet', 'Pacote', 'IP (IPv4/IPv6), ICMP (ping), OSPF, RIP, NAT — ROTEADOR'],
            ['2', 'Enlace de Dados', 'Acesso à Rede', 'Quadro (Frame)', 'Ethernet, Wi-Fi (802.11), Endereço MAC, ARP, CRC — SWITCH / BRIDGE'],
            ['1', 'Física', 'Acesso à Rede', 'Bits', 'Cabos UTP, Fibra, sinais elétricos/ópticos/rádio — HUB / REPETIDOR'],
          ],
        },
        callout: {
          type: 'mnemonic',
          title: 'Mnemônico das 7 Camadas OSI (1 → 7)',
          text: '"Fui Em Roma Trazer Salame Para Antônio" → 1-Física, 2-Enlace, 3-Rede, 4-Transporte, 5-Sessão, 6-Apresentação, 7-Aplicação.\nPDUs (1→4): "Bi-Qua-Pa-Se" (Bits, Quadros, Pacotes, Segmentos)!',
        },
      },
      {
        title: '2. Tabela Master de Protocolos e Portas TCP/UDP',
        body: 'Esta tabela sozinha responde dezenas de questões da Avança SP:',
        table: {
          headers: ['Protocolo', 'Porta', 'Transp.', 'Função Principal'],
          rows: [
            ['FTP', '20 / 21', 'TCP', 'Transferência de arquivos (20 = dados, 21 = controle). SFTP roda sobre SSH (22).'],
            ['SSH', '22', 'TCP', 'Acesso remoto SEGURO (criptografado) a servidores Linux/rede (Potim Q22!).'],
            ['Telnet', '23', 'TCP', 'Acesso remoto SEM criptografia (texto puro — inseguro!).'],
            ['SMTP', '25 / 587 / 465', 'TCP', 'ENVIO de e-mails ("Sua Mensagem Tá Partindo" — Potim Q32!).'],
            ['DNS', '53', 'UDP/TCP', 'Traduz nomes de domínio em endereços IP (Potim Q31!).'],
            ['DHCP', '67 / 68', 'UDP', 'Atribui IP, máscara, gateway e DNS automaticamente (Potim Q24 e Q26!).'],
            ['HTTP / HTTPS', '80 / 443', 'TCP', 'Navegação Web (HTTPS usa criptografia TLS/SSL na porta 443).'],
            ['POP3', '110 (995 SSL)', 'TCP', 'Recebimento de e-mail: baixa para o cliente (por padrão remove do servidor).'],
            ['IMAP', '143 (993 SSL)', 'TCP', 'Recebimento de e-mail: sincroniza pastas diretamente no servidor (ideal p/ vários dispositivos).'],
            ['SNMP', '161 / 162', 'UDP', 'Gerenciamento e monitoramento de dispositivos de rede (roteadores, switches, servidores).'],
            ['RDP', '3389', 'TCP/UDP', 'Área de Trabalho Remota do Windows (Remote Desktop Protocol).'],
            ['ICMP', '— (Camada 3)', 'IP', 'Mensagens de controle e diagnóstico de rede (`ping` e `tracert`).'],
            ['ARP', '— (Camada 2/3)', '—', 'Resolve endereço IP (lógico) em endereço MAC (físico) na rede local.'],
          ],
        },
      },
      {
        title: '3. Internet, Intranet, Extranet, Arquiteturas e Detecção de Erros',
        body: `• Internet: rede mundial pública interligada por TCP/IP.
• Intranet (Potim Q23): rede privada INTERNA usando tecnologia web/TCP-IP, restrita a colaboradores autorizados da organização.
• Extranet (F. Morato Q43): parte da Intranet estendida de forma restrita e autenticada pela Internet a usuários EXTERNOS autorizados (parceiros, fornecedores, clientes).
• Cliente-Servidor vs. Peer-to-Peer (Varginha Q37):
  — Cliente-Servidor: nós clientes requisitam serviços/dados a um servidor centralizado.
  — Peer-to-Peer (P2P): nós equivalentes compartilham recursos diretamente entre si sem servidor central.
• Detecção de Erros na Transmissão (Varginha Q34):
  — CRC (Verificação de Redundância Cíclica): algoritmo baseado em códigos cíclicos/divisão polinomial que gera valor de tamanho fixo (FCS) para detectar corrupção de dados em redes e armazenamento.
  — Bit de Paridade: método mais simples (adiciona 1 bit para tornar o total de bits 1 par ou ímpar; detecta 1 bit errado, mas falha em 2 erros simultâneos).
  — Código de Hamming: além de detectar, consegue CORRIGIR erros de 1 bit.`,
      },
    ],
  },

  {
    id: 'esp-ip-cidr-cabeamento',
    subject: 'especificos',
    order: 16,
    title: 'IPv4/IPv6, Sub-redes CIDR, NAT, Cabeamento e Equipamentos',
    shortTitle: 'IP, CIDR, Cabeamento & Equip.',
    subtitle: 'Cálculo rápido de sub-redes, IPs privados, NAT, roteamento OSPF, cabeamento estruturado, topologias e Wi-Fi.',
    incidence: 'Altíssima',
    estimatedMinutes: 50,
    avancaSpProfile:
      'Presente com peso pesado em todas as provas técnicas: Varginha (NAT Q22, CIDR /20 Q28), Potim (Roteador Q25, Switch Q36/Q39, OSPF Q38) e Francisco Morato (Cabeamento estruturado Q28, Topologia Estrela Q29, Placa de rede Q30).',
    keyTakeaways: [
      'IPv4 tem 32 bits (4 octetos de 0 a 255); IPv6 tem 128 bits (8 grupos hexadecimais, loopback `::1`).',
      'Fórmula CIDR: Total de endereços = 2^(32 − prefixo); Hosts válidos = 2^(32 − prefixo) − 2. Ex.: /20 -> 2¹² = 4.096 endereços (Varginha Q28!).',
      'IPs Privados (RFC 1918): 10.0.0.0/8 | 172.16.0.0/12 (172.16 a 172.31) | 192.168.0.0/16. Traduzidos para IP público pelo NAT!',
      'Cabeamento Estruturado: Backbone (vertical), Horizontal (máx. 90m + 10m patch cords = 100m), Sala de Equipamentos, Armário de Telecom e Área de Trabalho.',
    ],
    sections: [
      {
        title: '1. Endereçamento IPv4, IPs Privados, NAT e Sub-redes CIDR',
        body: `• Endereços Especiais IPv4:
  — Loopback (teste local): ` + '`127.0.0.0/8`' + ` (clássico: ` + '`127.0.0.1`' + `).
  — APIPA (quando falha o DHCP no Windows): ` + '`169.254.0.0/16`' + `.
  — Faixas Privadas RFC 1918 (não roteáveis diretamente na Internet — usadas com NAT):
    * Classe A privada: 10.0.0.0 a 10.255.255.255 (/8)
    * Classe B privada: 172.16.0.0 a 172.31.255.255 (/12)
    * Classe C privada: 192.168.0.0 a 192.168.255.255 (/16)
• NAT (Network Address Translation — Varginha Q22!): traduz IPs privados da LAN para um (ou poucos) IP público na saída ao provedor (ISP). PAT/NAPT usa portas TCP/UDP para permitir que dezenas de máquinas compartilhem o mesmo IP público.

Tabela de Referência Rápida CIDR (decore os prefixos mais cobrados!):`,
        table: {
          headers: ['Prefixo', 'Máscara Decimal', 'Bits Host (32−p)', 'Total Endereços', 'Hosts Válidos (−2)'],
          rows: [
            ['/20', '255.255.240.0', '12', '4.096 (Varginha Q28!)', '4.094'],
            ['/24', '255.255.255.0', '8', '256', '254'],
            ['/25', '255.255.255.128', '7', '128', '126'],
            ['/26', '255.255.255.192', '6', '64', '62'],
            ['/27', '255.255.255.224', '5', '32', '30'],
            ['/28', '255.255.255.240', '4', '16', '14'],
            ['/29', '255.255.255.248', '3', '8', '6'],
            ['/30', '255.255.255.252', '2', '4 (enlaces ponto-a-ponto)', '2'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'Pratique no Nosso Laboratório CIDR!',
          text: 'Aba "Lab Prático" > "Calculadora & Desafio CIDR": treine mentalmente prefixos /20 a /30 até calcular a potência de 2 em menos de 5 segundos!',
        },
      },
      {
        title: '2. Roteamento Dinâmico e Equipamentos de Rede',
        body: `• Protocolos de Roteamento Dinâmico (Potim Q38):
  — OSPF (Open Shortest Path First): roteamento interno (IGP) por Estado de Enlace (Link-State / Dijkstra), rápido e escalável em redes corporativas.
  — RIP: roteamento interno por Vetor de Distância (métrica: contagem de saltos, máx. 15 saltos).
  — BGP: roteamento externo (EGP) que interliga Sistemas Autônomos (AS) na Internet.
• Equipamentos Ativos de Rede:
  — Placa de Rede (NIC — F. Morato Q30): necessária em todo dispositivo da rede; possui endereço físico MAC (48 bits hexadecimal).
  — Hub (Camada 1): repetidor multiporta; replica sinal para TODAS as portas (1 único domínio de colisão — obsoleto).
  — Switch (Camada 2 — Potim Q36 e Q39): comuta quadros inteligentemente pela tabela MAC, segmentando domínios de colisão (cada porta = 1 domínio de colisão). Switch L3 também roteia entre VLANs.
  — Roteador (Camada 3 — Potim Q25): interliga redes distintas, segmenta domínios de broadcast e encaminha pacotes IP.
  — Access Point (AP): ponto de acesso sem fio que conecta dispositivos Wi-Fi (802.11) à rede cabeada.
  — Modem: modula/demodula sinal da operadora (fibra ONT/ONU, cabo coaxial, DSL).`,
      },
      {
        title: '3. Cabeamento Estruturado, Meios de Transmissão e Topologias',
        body: `• Cabeamento Estruturado (TIA-568 / NBR 14565 — F. Morato Q28):
  — Subsistemas oficiais: Entrada de Facilidades, Sala de Equipamentos, Cabeamento de Backbone (vertical, liga andares/salas), Armário de Telecomunicações (Patch Panel + Switches), Cabeamento Horizontal (máx. 90 m fixos + 10 m de patch cords = 100 m no UTP) e Área de Trabalho, além de eletrodutos e caixas de passagem.
• Par Trançado (UTP/STP — Conector RJ-45):
  — Categorias: Cat5e (até 1 Gbps / 100 MHz), Cat6 (1 Gbps a 100 m; 10 Gbps até 55 m / 250 MHz), Cat6a (10 Gbps até 100 m / 500 MHz).
  — Padrões de crimpagem: T568A e T568B. Cabo Direto (Straight-through) = mesmo padrão nas duas pontas (PC ↔ Switch). Cabo Crossover = T568A numa ponta e T568B na outra (antigamente para PC ↔ PC; hoje placas Gigabit têm Auto-MDIX).
• Fibra Óptica: imune a interferência eletromagnética, altíssimas velocidades e longas distâncias.
  — Monomodo (SMF — núcleo fino ~9 µm, laser, capa amarela): longas distâncias (dezenas de km).
  — Multimodo (MMF — núcleo ~50/62,5 µm, LED/VCSEL, capa laranja/aqua): distâncias curtas/médias (backbones prediais/datacenters).
• Topologias de Rede (F. Morato Q29!):
  — Estrela (Star): todos os nós ligados a um concentrador central (Switch). Fácil manutenção; falha em um cabo afeta só aquele PC, mas falha no switch central derruba a sub-rede.
  — Barramento (Bus): todos ligados a um único cabo compartilhado com terminadores nas pontas (obsoleto; rompimento do cabo derruba tudo).
  — Anel (Ring): nós em circuito fechado (ex.: Token Ring / FDDI).
  — Malha (Mesh): múltiplas conexões redundantes entre nós (altíssima tolerância a falhas, alto custo).
  — Árvore / Híbrida: combinação hierárquica de estrelas/topologias.
• Wi-Fi (IEEE 802.11): 802.11n (Wi-Fi 4), 802.11ac (Wi-Fi 5 — 5 GHz), 802.11ax (Wi-Fi 6/6E — 2.4/5/6 GHz). Segurança: NUNCA use WEP (quebrado); prefira WPA2-AES ou WPA3 com senha forte!`,
      },
    ],
  },

  {
    id: 'esp-seguranca-itil-lgpd',
    subject: 'especificos',
    order: 17,
    title: 'Segurança, Backup, Virtualização, LGPD, ITIL/Suporte e Ética',
    shortTitle: 'Segurança, Virt., ITIL & Ética',
    subtitle: 'Pilares CID, malwares, criptografia, VPN, backup 3-2-1, virtualização (Hypervisors/VMs), ITIL v4, LGPD e ética profissional.',
    incidence: 'Altíssima',
    estimatedMinutes: 55,
    avancaSpProfile:
      'Núcleo central do Edital Oficial 01/2026 de Limeira (pág. 92): Segurança da Informação, Backup, Noções de Virtualização, LGPD (Lei 13.709/2018), Help Desk/Service Desk, ITIL e Ética Profissional!',
    keyTakeaways: [
      'Pilares CID + A + I: Confidencialidade (sigilo), Integridade (não alterado), Disponibilidade (acessível), Autenticidade (identidade), Irretratabilidade/Não Repúdio.',
      'Criptografia Assimétrica: para CONFIDENCIALIDADE usa Chave PÚBLICA do destinatário; para ASSINATURA DIGITAL assina com Chave PRIVADA do remetente!',
      'Virtualização: Hypervisor Tipo 1 (Bare-Metal: ESXi, Hyper-V, KVM) roda direto no hardware; Tipo 2 (Hosted: VirtualBox, VMware Workstation) roda sobre SO host. Snapshot NÃO é backup!',
      'Backup: Completo (restauração rápida), Incremental (gravação rápida, restauração lenta), Diferencial (desde o último Full). Regra 3-2-1.',
      'ITIL: Incidente (restaurar rápido) vs Problema (causa raiz) vs Requisição (pedido padrão). Ética Profissional: sigilo sobre dados, impessoalidade, software legalizado e registro de chamados.',
    ],
    sections: [
      {
        title: '1. Pilares da Segurança, Malwares e Engenharia Social',
        body: `• 5 Princípios da Segurança da Informação:
  1) Confidencialidade (Sigilo): garantir que a informação só seja acessada por quem tem autorização (ex.: criptografia, controle de acesso).
  2) Integridade: garantir que os dados não foram alterados/corrompidos indevidamente (ex.: funções Hash SHA-256).
  3) Disponibilidade: garantir que sistemas e dados estejam acessíveis sempre que autorizados precisarem (ex.: backup, nobreak, redundância, proteção anti-DDoS).
  4) Autenticidade: comprovar que quem enviou/acessou é realmente quem afirma ser (ex.: MFA/2FA, certificado digital).
  5) Irretratabilidade (Não Repúdio): impedir que o autor negue ter realizado uma ação/assinatura (ex.: assinatura digital).`,
        table: {
          headers: ['Ameaça / Malware', 'Como Atua'],
          rows: [
            ['Vírus', 'Precisa de um arquivo hospedeiro e da ação do usuário para se executar e propagar.'],
            ['Worm (Verme)', 'Propaga-se AUTOMATICAMENTE pela rede explorando vulnerabilidades, sem precisar de arquivo hospedeiro.'],
            ['Trojan (Cavalo de Troia)', 'Disfarça-se de software legítimo/útil, mas executa ações maliciosas ocultas (não se autorreplica).'],
            ['Ransomware', 'Criptografa os arquivos da vítima/rede e exige pagamento de resgate (defesa #1: backup offline!).'],
            ['Spyware / Keylogger', 'Monitora atividades secretamente (Keylogger captura teclas digitadas; Screenlogger captura tela).'],
            ['Rootkit', 'Conjunto de ferramentas que esconde a presença do invasor e mantém acesso privilegiado (root).'],
            ['Phishing / Engenharia Social', 'Explora a ingenuidade/emoção humana (e-mails/sites falsos) para roubar senhas e dados.'],
            ['Spam', 'Envio em massa de mensagens eletrônicas não autorizadas/não solicitadas (F. Morato Q36!).'],
            ['DoS / DDoS', 'Negação de Serviço (Distribuída via botnet): sobrecarrega servidor afetando a DISPONIBILIDADE.'],
          ],
        },
      },
      {
        title: '2. Criptografia, VPN, Firewall e Rotinas de Backup',
        body: `• Criptografia Simétrica (ex.: AES, 3DES): usa a MESMA chave secreta para cifrar e decifrar (muito rápida, ideal para grandes volumes).
• Criptografia Assimétrica (ex.: RSA, ECC): usa um PAR de chaves matematicamente ligadas (Pública e Privada):
  — Para SIGILO: remetente cifra com a Chave PÚBLICA do destinatário → só o destinatário decifra com sua Chave PRIVADA.
  — Para ASSINATURA DIGITAL: remetente calcula o HASH (SHA-256) e cifra com sua Chave PRIVADA → qualquer pessoa valida com a Chave PÚBLICA do remetente (garante Autenticidade, Integridade e Não Repúdio — NÃO garante sigilo sozinha!).
• VPN (Varginha Q32): cria túnel criptografado seguro sobre a internet (IPSec, WireGuard, OpenVPN).
• Firewall: filtra tráfego de rede (entrada/saída) segundo regras de IP, porta e estado da conexão (Stateless vs Stateful vs NGFW). IDS detecta intrusões; IPS detecta e BLOQUEIA.

• Estratégias de Backup (Regra 3-2-1: 3 cópias dos dados, em 2 mídias diferentes, sendo 1 fora do local / offline):`,
        table: {
          headers: ['Tipo de Backup', 'O que Copia', 'Velocidade Gravação', 'Velocidade Restauração'],
          rows: [
            ['Completo (Full)', 'Todos os arquivos selecionados (limpa bit de arquivo).', 'Mais lento / ocupa mais espaço', 'Mais RÁPIDO (só 1 conjunto)'],
            ['Incremental', 'Apenas o que mudou desde o ÚLTIMO backup (full ou incremental).', 'Mais RÁPIDO / menor espaço', 'Mais LENTO (precisa do Full + TODOS os incrementais em ordem)'],
            ['Diferencial', 'Tudo o que mudou desde o ÚLTIMO BACKUP COMPLETO.', 'Intermediário (cresce a cada dia)', 'Intermediário (precisa só do Full + ÚLTIMO diferencial)'],
          ],
        },
      },
      {
        title: '3. Suporte Técnico (Help Desk / Service Desk / ITIL v4) e LGPD',
        body: `• Níveis de Suporte Técnico:
  — Nível 1 (N1 — Help Desk / Service Desk): primeiro ponto de contato (SPOC), registro/triagem de chamados, resolução rápida de problemas conhecidos (senhas, impressoras, acesso remoto via RDP/AnyDesk/TeamViewer).
  — Nível 2 (N2): técnicos especializados para incidentes complexos escalados pelo N1 (redes, servidores, hardware avançado).
  — Nível 3 (N3): especialistas/engenharia/desenvolvedores ou suporte do fabricante.
• Conceitos ITIL essenciais para prova:
  — Incidente: interrupção não planejada ou redução na qualidade de um serviço. Objetivo: RESTAURAR o serviço o mais rápido possível (mesmo com solução de contorno / workaround)!
  — Problema: CAUSA RAIZ de um ou mais incidentes (evita que o incidente volte a ocorrer).
  — Requisição de Serviço: solicitação rotineira e pré-aprovada do usuário (reset de senha, instalação de software padrão, criação de conta).
  — SLA (Service Level Agreement — Acordo de Nível de Serviço): compromisso formal entre TI e cliente definindo metas (ex.: tempo máximo de resposta e resolução). OLA = acordo interno entre equipes de TI.
• LGPD — Lei nº 13.709/2018 (aplicada integralmente a órgãos públicos!):
  — Dado Pessoal: informação relacionada a pessoa natural identificada ou identificável (nome, CPF, e-mail, IP).
  — Dado Pessoal Sensível: origem racial/étnica, convicção religiosa, opinião política, filiação sindical, dado referente à saúde/vida sexual, dado genético ou biométrico.
  — Agentes de Tratamento:
    * Controlador: quem toma as DECISÕES sobre o tratamento dos dados (ex.: a Prefeitura Municipal).
    * Operador: quem realiza o tratamento EM NOME do controlador.
    * Encarregado (DPO): canal de comunicação entre o controlador, os titulares e a ANPD (Autoridade Nacional de Proteção de Dados).`,
      },
      {
        title: '4. Noções de Virtualização (Previsto no Edital Limeira 01/2026!)',
        body: `A virtualização permite executar múltiplos sistemas operacionais ou ambientes isolados sobre um mesmo hardware físico, reduzindo custos de energia, espaço e facilitando alta disponibilidade:`,
        table: {
          headers: ['Conceito', 'Como Funciona', 'Exemplos / Pegadinhas de Prova'],
          rows: [
            ['Hypervisor Tipo 1 (Bare-Metal)', 'Instalado DIRETAMENTE sobre o hardware físico do servidor, sem SO hospedeiro intermediário.', 'VMware ESXi, Microsoft Hyper-V, KVM / Proxmox, Citrix XenServer. Melhor desempenho para data centers!'],
            ['Hypervisor Tipo 2 (Hosted)', 'Instalado como aplicativo sobre um SO hospedeiro (Windows, Linux ou macOS).', 'Oracle VirtualBox, VMware Workstation/Player. Ideal para laboratório e desktop.'],
            ['Máquina Virtual (VM)', 'Emula hardware completo e executa um Sistema Operacional convidado completo (kernel próprio).', 'Permite rodar Linux dentro de Windows (e vice-versa) com forte isolamento.'],
            ['Container (ex.: Docker)', 'Empacota aplicação + dependências compartilhando o MESMO KERNEL do SO host.', 'Muito mais leve e rápido para subir que uma VM, porém depende do kernel compatível.'],
            ['Snapshot vs. Backup', 'Snapshot congela o estado da VM em um instante para rollback rápido (ex.: antes de atualizar).', 'PEGADINHA: Snapshot NÃO substitui backup! Se o disco/storage físico queimar, perde-se a VM e seus snapshots.'],
          ],
        },
      },
      {
        title: '5. Ética Profissional no Suporte Técnico e Serviço Público',
        body: `O item final dos Conhecimentos Específicos de Limeira (pág. 92) é "Ética Profissional". O Técnico de Suporte frequentemente manipula máquinas com dados sigilosos e contas privilegiadas — por isso, a banca cobra postura ética prática:
• Sigilo e Confidencialidade: nunca visualizar, copiar, fotografar ou divulgar documentos, e-mails ou dados pessoais/sensíveis encontrados em equipamentos durante manutenção.
• Princípio do Menor Privilégio e Legalidade: usar credenciais administrativas apenas para o estrito cumprimento do chamado; jamais instalar software pirata/sem licença ou remover travas de segurança sem autorização formal.
• Urbanidade, Impessoalidade e Clareza: tratar usuários internos e cidadãos com respeito, paciência e sem privilégios pessoais, evitando jargão intimidador.
• Rastreabilidade e Zelo Patrimonial: registrar todo atendimento no sistema de chamados (Help/Service Desk), zelar pelos equipamentos públicos e recusar vantagens indevidas.`,
      },
    ],
  },

  {
    id: 'esp-bd-sql-prog',
    subject: 'especificos',
    order: 18,
    title: 'Programação (.NET/C#/PHP/Java/JS, Estruturas, Git) e BD (MER/SQL)',
    shortTitle: 'Prog., Git & Banco de Dados',
    subtitle: 'Modelagem MER/DER, SQL (DDL/DML/DQL/Triggers), MS SQL Server/MySQL/PostgreSQL, Estruturas de Dados, Git e .NET/C#/PHP/Java/JS.',
    incidence: 'Altíssima',
    estimatedMinutes: 55,
    avancaSpProfile:
      'TODAS as provas específicas de 2025 (F. Morato, Potim, Varginha) cobraram SQL/BD e Programação — e o Edital Oficial de Limeira 01/2026 (pág. 92) detalha ainda: Estruturas de Dados, Java, JavaScript, Controle de Versão (Git), Modelagem Conceitual/Lógica/Física e PostgreSQL!',
    keyTakeaways: [
      'Modelagem: Conceitual (MER/DER — negócio, independente de SGBD) → Lógica (tabelas, PK/FK, normalização 1FN/2FN/3FN) → Física (tipos exatos, índices no SGBD).',
      'SQL: DDL (CREATE/ALTER/DROP), DML (INSERT/UPDATE/DELETE), DQL (SELECT), DCL (GRANT/REVOKE), TCL (COMMIT/ROLLBACK). Triggers NÃO disparam em SELECT!',
      'SGBDs do edital: MS SQL Server (Microsoft, porta 1433), MySQL (open source/Oracle, porta 3306) e PostgreSQL (objeto-relacional open source, porta 5432).',
      'Estruturas de Dados: Pilha = LIFO (push/pop); Fila = FIFO (enqueue/dequeue); Vetor (acesso por índice O(1)); Lista Encadeada (nós/ponteiros); Árvore (hierárquica).',
      'Git: fluxo diário git status → git add (staging) → git commit (repositório local) → git push (remoto); git pull (fetch + merge); git branch / git merge.',
    ],
    sections: [
      {
        title: '1. SGBDs Relacionais, Chaves e Microsoft Access',
        body: `• SGBDs cobrados pela Avança SP (Potim Q29, Q35 e F. Morato Q50):
  — MySQL: SGBD relacional de código aberto, amplamente usado em aplicações web (pilha LAMP).
  — PostgreSQL: SGBD objeto-relacional de código aberto muito robusto.
  — MS SQL Server: SGBD relacional corporativo da Microsoft integrado à sua stack (.NET/Windows Server).
  — Oracle Database: SGBD corporativo proprietário da Oracle.
  — MongoDB: banco NoSQL (NÃO relacional — orientado a documentos JSON/BSON).
  — Microsoft Access (F. Morato Q50!):
    * Tabela: local onde os dados são armazenados (formato matricial: linhas = registros/tuplas; colunas = campos/atributos).
    * Consulta (Query): maneira predefinida de pesquisar, filtrar ou calcular dados das tabelas.
    * Formulário: interface personalizada para entrada e manipulação dos dados.
    * Relatório: formatação dos dados para visualização e impressão.
• Chaves e Normalização:
  — Chave Primária (PK): única e NOT NULL (ex.: ` + '`CODFUN INTEGER NOT NULL PRIMARY KEY`' + ` — F. Morato Q49!).
  — Chave Estrangeira (FK): liga tabelas garantindo integridade referencial.
  — 1FN: atributos atômicos (sem grupos repetitivos); 2FN: sem dependência parcial; 3FN: sem dependência transitiva.`,
      },
      {
        title: '2. Comandos SQL, Stored Procedures e Triggers',
        body: 'Domine a divisão dos subconjuntos SQL e os recursos avançados cobrados em Varginha 2025:',
        code: {
          label: 'SQL Essencial (DDL + DML + DQL + Operadores)',
          content: `-- DDL (Definição de Estrutura): CREATE, ALTER, DROP, TRUNCATE
CREATE TABLE cadfun (
  CODFUN INTEGER NOT NULL PRIMARY KEY,
  NOME   VARCHAR(40) NOT NULL,
  DEPTO  CHAR(2),
  SALARIO DECIMAL(10, 2)
);

-- DML / DQL (Manipulação e Consulta de Dados)
INSERT INTO cadfun (CODFUN, NOME, DEPTO, SALARIO) VALUES (1, 'Ana', 'TI', 3418.00);
SELECT NOME, SALARIO FROM cadfun WHERE DEPTO = 'TI' AND SALARIO >= 3000 ORDER BY NOME ASC;
UPDATE cadfun SET SALARIO = 3600.00 WHERE CODFUN = 1;
DELETE FROM cadfun WHERE CODFUN = 1;

-- Operadores Lógicos SQL (MySQL - F. Morato Q48):
-- AND = conjunção ("E") | OR = disjunção ("OU") | NOT = negação | XOR = ou exclusivo`,
        },
        callout: {
          type: 'trap',
          title: 'Pegadinhas de Varginha 2025: Stored Procedures e Triggers',
          text: '• Stored Procedures (Q24): procedimentos armazenados pré-compilados no SGBD que usam programação modular e garantem acesso consistente pelas aplicações.\n• Triggers / Gatilhos (Q35): executam automaticamente no servidor quando ocorre INSERT, UPDATE ou DELETE (garantem integridade). Triggers NÃO servem para executar consultas SELECT!',
        },
      },
      {
        title: '3. Programação Cobrada pela Avança SP: PHP, C# e Visual Basic (.NET)',
        body: `• Plataforma .NET da Microsoft (F. Morato Q44, Potim Q30 e Q33):
  — C#: linguagem orientada a objetos moderna da Microsoft na plataforma .NET.
  — Visual Basic: linguagem visual de fácil aprendizagem da Microsoft que evoluiu para o Visual Basic .NET (VB.NET).
  — Desvio condicional simples: apenas ` + '`if (condicao) { ... }`' + ` sem ` + '`else`' + ` (F. Morato Q45!). Com ` + '`else`' + `, é desvio condicional composto.

• PHP (Hypertext Preprocessor — F. Morato Q46/47, Potim Q27, Varginha Q23/27):
  — Executada predominantemente no LADO DO SERVIDOR (server-side) para desenvolvimento web.
  — Variáveis sempre começam com cifrão (` + '`$nome = "Sr. Fulano";`' + `).
  — Operadores: ` + '`=`' + ` é atribuição; ` + '`==`' + ` compara valor; ` + '`===`' + ` compara valor e tipo; ` + '`>=`' + ` maior ou igual.
  — Constantes (Varginha Q23): identificam valor simples que NÃO pode ser alterado durante a execução (` + '`define("PI", 3.14);`' + ` ou ` + '`const TAXA = 10;`' + `).
  — Propriedades de classe em PHP (Varginha Q27): exigem modificador de visibilidade (` + '`public`' + `, ` + '`protected`' + `, ` + '`private`' + `) e valor inicial constante (` + '`public $var1 = myConstant;`' + ` — não pode inicializar com chamada de método ou outra variável ` + '`$myVar`' + `!).`,
      },
      {
        title: '4. Modelagem de Dados (Conceitual, Lógica e Física) e SGBDs do Edital',
        body: `O Edital de Limeira (pág. 92) exige "Modelagem de dados conceitual, lógica e física" e os 3 SGBDs MS SQL Server, MySQL e PostgreSQL:`,
        table: {
          headers: ['Etapa / SGBD', 'Foco Principal', 'Elementos-Chave para Prova'],
          rows: [
            ['Modelagem Conceitual', 'Visão do negócio (independente de SGBD)', 'MER / DER (Peter Chen): Entidades (retângulo), Atributos (elipse), Relacionamentos (losango) e Cardinalidades (1:1, 1:N, N:N).'],
            ['Modelagem Lógica', 'Estrutura do modelo relacional', 'Tabelas, colunas, PK, FK, integridade referencial, Normalização (1FN/2FN/3FN); relacionamento N:N vira tabela associativa.'],
            ['Modelagem Física', 'Implementação concreta no SGBD', 'Scripts DDL específicos, tipos de dados (VARCHAR, INT, SERIAL, JSONB), índices, tablespaces e armazenamento em disco.'],
            ['MS SQL Server', 'Proprietário (Microsoft) — Porta 1433', 'Dialeto T-SQL, forte integração com Windows Server / Active Directory / .NET (C#).'],
            ['MySQL', 'Open Source / Oracle — Porta 3306', 'Altamente popular na web (pilha LAMP com Linux, Apache e PHP); backup lógico com mysqldump.'],
            ['PostgreSQL', 'Open Source (Licença PostgreSQL) — Porta 5432', 'SGBD objeto-relacional muito robusto, rigoroso com padrão SQL e ACID, suporte a MVCC, JSONB e backup lógico com pg_dump.'],
          ],
        },
      },
      {
        title: '5. Estruturas de Dados, POO, Testes e Depuração',
        body: `• Estruturas de Dados Fundamentais:
  — Vetor (Array): tamanho fixo, elementos do mesmo tipo armazenados em posições contíguas de memória; acesso direto pelo índice em tempo constante O(1).
  — Lista Encadeada: nós ligados por ponteiros/referências; inserção e remoção flexíveis sem precisar realocar blocos contíguos.
  — Pilha (Stack — LIFO: Last-In, First-Out): o ÚLTIMO elemento inserido (push) é o PRIMEIRO a sair (pop). Exemplos clássicos: desfazer (Ctrl+Z), histórico de navegação, pilha de chamadas de funções (call stack).
  — Fila (Queue — FIFO: First-In, First-Out): o PRIMEIRO elemento inserido (enqueue) é o PRIMEIRO a sair (dequeue). Exemplos: fila de impressão (spooler), fila de atendimento de chamados.
  — Árvore: estrutura hierárquica não linear composta por nó raiz, nós internos e folhas (em Árvore Binária de Busca, menores ficam à esquerda e maiores à direita).
• 4 Pilares da Orientação a Objetos (POO): Abstração, Encapsulamento (private/protected + getters/setters), Herança (reutilização via superclasse/subclasse) e Polimorfismo (sobrescrita/sobrecarga de métodos).
• Testes e Depuração:
  — Depuração (Debugging): uso de breakpoints, inspeção de variáveis e execução passo a passo para localizar e corrigir bugs.
  — Caixa-Preta (funcional): testa entradas e saídas sem ver o código. Caixa-Branca (estrutural): inspeciona caminhos internos do código-fonte.
  — Níveis: Teste Unitário (função isolada) → Integração (módulos juntos) → Sistema (aplicação inteira) → Regressão (garante que uma alteração não quebrou funções antigas).`,
      },
      {
        title: '6. Java, JavaScript e Controle de Versão (Git)',
        body: `• Java: linguagem fortemente tipada, orientada a objetos; o código-fonte (.java) é compilado em BYTECODE (.class) e executado pela JVM (Java Virtual Machine), garantindo portabilidade ("write once, run anywhere").
• JavaScript: linguagem interpretada/JIT de tipagem dinâmica (NÃO é derivada de Java!). É o padrão dos navegadores web para interatividade e manipulação do DOM, além de rodar no servidor com Node.js. Atenção: "let" e "const" têm escopo de bloco ("const" não permite reatribuição); "===" compara valor E tipo (estrito), enquanto "==" converte tipos.
• Controle de Versão Distribuído (Git): permite histórico completo, trabalho em equipe em ramificações (branches) e reversão segura de alterações.`,
        code: {
          label: 'Git — Fluxo e Comandos Campeões de Concurso',
          content: `git init                     # Cria um novo repositório Git local
git clone <url>              # Baixa um repositório remoto completo (com histórico)
git status                   # Mostra arquivos modificados, não rastreados e no staging
git add arquivo.js           # Adiciona alterações à área de preparação (staging/index)
git commit -m "Corrige bug"  # Grava snapshot permanente no repositório LOCAL
git push origin main         # Envia commits locais para o repositório REMOTO
git pull origin main         # Busca (fetch) e mescla (merge) atualizações do remoto
git branch nova-funcao       # Lista ou cria uma nova ramificação (branch)
git checkout / git switch    # Troca de branch ativa
git merge nova-funcao        # Une o histórico de outra branch na branch atual
git log                      # Exibe o histórico de commits`,
        },
      },
    ],
  },
];
