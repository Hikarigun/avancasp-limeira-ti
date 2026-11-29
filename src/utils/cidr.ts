export interface CidrInfo {
  valid: boolean;
  error?: string;
  ip: string;
  prefix: number;
  maskDecimal: string;
  wildcardMask: string;
  networkAddress: string;
  broadcastAddress: string;
  firstHost: string;
  lastHost: string;
  totalAddresses: number;
  usableHosts: number;
  hostBits: number;
  ipClass: string;
  isPrivate: boolean;
  privateRangeLabel: string;
  ipBinary: string;
  maskBinary: string;
}

function ipToUint32(octets: number[]): number {
  return (((octets[0] << 24) >>> 0) | (octets[1] << 16) | (octets[2] << 8) | octets[3]) >>> 0;
}

function uint32ToIp(n: number): string {
  return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
}

function uint32ToBinary(n: number): string {
  return [
    ((n >>> 24) & 255).toString(2).padStart(8, '0'),
    ((n >>> 16) & 255).toString(2).padStart(8, '0'),
    ((n >>> 8) & 255).toString(2).padStart(8, '0'),
    (n & 255).toString(2).padStart(8, '0'),
  ].join('.');
}

export function calculateCidr(ipInput: string, prefixInput: number): CidrInfo {
  const parts = ipInput.trim().split('.');
  if (parts.length !== 4) {
    return {
      valid: false,
      error: 'Digite um endereço IPv4 válido com 4 octetos (ex.: 192.168.10.25).',
    } as CidrInfo;
  }

  const octets = parts.map((p) => Number(p));
  if (octets.some((o) => !Number.isInteger(o) || o < 0 || o > 255 || parts.some((p) => p === ''))) {
    return {
      valid: false,
      error: 'Cada octeto do IPv4 deve ser um inteiro entre 0 e 255.',
    } as CidrInfo;
  }

  const prefix = Math.max(0, Math.min(32, Math.floor(prefixInput)));
  const ipNum = ipToUint32(octets);
  const maskNum = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  const wildcardNum = (~maskNum) >>> 0;
  const networkNum = (ipNum & maskNum) >>> 0;
  const broadcastNum = (networkNum | wildcardNum) >>> 0;
  const hostBits = 32 - prefix;
  const totalAddresses = Math.pow(2, hostBits);
  const usableHosts = hostBits <= 1 ? (hostBits === 0 ? 1 : 0) : totalAddresses - 2;

  const firstHost = hostBits <= 1 ? uint32ToIp(networkNum) : uint32ToIp((networkNum + 1) >>> 0);
  const lastHost = hostBits <= 1 ? uint32ToIp(broadcastNum) : uint32ToIp((broadcastNum - 1) >>> 0);

  let ipClass = 'Classe E (Experimental)';
  if (octets[0] <= 127) ipClass = octets[0] === 127 ? 'Classe A (Loopback)' : 'Classe A';
  else if (octets[0] <= 191) ipClass = 'Classe B';
  else if (octets[0] <= 223) ipClass = 'Classe C';
  else if (octets[0] <= 239) ipClass = 'Classe D (Multicast)';

  let isPrivate = false;
  let privateRangeLabel = 'IP Público (Roteável na Internet)';
  if (octets[0] === 10) {
    isPrivate = true;
    privateRangeLabel = 'IP Privado RFC 1918 (10.0.0.0/8)';
  } else if (octets[0] === 172 && octets[1] >= 16 && octets[1] <= 31) {
    isPrivate = true;
    privateRangeLabel = 'IP Privado RFC 1918 (172.16.0.0/12)';
  } else if (octets[0] === 192 && octets[1] === 168) {
    isPrivate = true;
    privateRangeLabel = 'IP Privado RFC 1918 (192.168.0.0/16)';
  } else if (octets[0] === 127) {
    isPrivate = true;
    privateRangeLabel = 'Loopback Local (127.0.0.0/8)';
  } else if (octets[0] === 169 && octets[1] === 254) {
    isPrivate = true;
    privateRangeLabel = 'APIPA / Link-Local (169.254.0.0/16)';
  }

  return {
    valid: true,
    ip: octets.join('.'),
    prefix,
    maskDecimal: uint32ToIp(maskNum),
    wildcardMask: uint32ToIp(wildcardNum),
    networkAddress: uint32ToIp(networkNum),
    broadcastAddress: uint32ToIp(broadcastNum),
    firstHost,
    lastHost,
    totalAddresses,
    usableHosts,
    hostBits,
    ipClass,
    isPrivate,
    privateRangeLabel,
    ipBinary: uint32ToBinary(ipNum),
    maskBinary: uint32ToBinary(maskNum),
  };
}
