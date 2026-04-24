export { AES } from './AES.js';
export { RSA } from './RSA.js';
export { SM4 } from './SM4.js';
export { Kyber, Dilithium } from './PostQuantum.js';
export { SHA256, SHA3, SM3, MD5, SHA1 } from './Hash.js';
export { XMSS, XMSS_MT } from './XMSS.js';

export const symmetricAlgorithms = [
  {
    id: 'aes',
    name: 'AES',
    algorithm: 'AES',
    category: 'symmetric',
    description: '高级加密标准',
    instance: () => new AES(128)
  },
  {
    id: 'des',
    name: 'DES',
    algorithm: 'DES',
    category: 'symmetric',
    description: '数据加密标准'
  },
  {
    id: '3des',
    name: '3DES',
    algorithm: '3DES',
    category: 'symmetric',
    description: '三重数据加密标准'
  },
  {
    id: 'blowfish',
    name: 'Blowfish',
    algorithm: 'Blowfish',
    category: 'symmetric',
    description: '自由开放的块密码算法'
  },
  {
    id: 'sm4',
    name: 'SM4',
    algorithm: 'SM4',
    category: 'symmetric',
    description: '国密对称加密算法',
    instance: () => new SM4()
  }
];

export const asymmetricAlgorithms = [
  {
    id: 'rsa',
    name: 'RSA',
    algorithm: 'RSA',
    category: 'asymmetric',
    description: '基于大数分解的非对称加密',
    instance: () => new RSA(2048)
  },
  {
    id: 'dsa',
    name: 'DSA',
    algorithm: 'DSA',
    category: 'asymmetric',
    description: '数字签名算法'
  },
  {
    id: 'ecc',
    name: 'ECC',
    algorithm: 'ECC',
    category: 'asymmetric',
    description: '椭圆曲线密码学'
  },
  {
    id: 'sm2',
    name: 'SM2',
    algorithm: 'SM2',
    category: 'asymmetric',
    description: '国密非对称加密算法'
  }
];

export const hashAlgorithms = [
  {
    id: 'sha256',
    name: 'SHA-256',
    algorithm: 'SHA256',
    category: 'hash',
    description: 'SHA-2家族，256位输出',
    instance: () => new SHA256()
  },
  {
    id: 'sha3',
    name: 'SHA-3',
    algorithm: 'SHA3',
    category: 'hash',
    description: '最新SHA标准，Keccak算法',
    instance: () => new SHA3(256)
  },
  {
    id: 'sm3',
    name: 'SM3',
    algorithm: 'SM3',
    category: 'hash',
    description: '国密哈希算法标准',
    instance: () => new SM3()
  },
  {
    id: 'md5',
    name: 'MD5',
    algorithm: 'MD5',
    category: 'hash',
    description: '128位消息摘要',
    instance: () => new MD5()
  },
  {
    id: 'sha1',
    name: 'SHA-1',
    algorithm: 'SHA1',
    category: 'hash',
    description: '160位安全哈希',
    instance: () => new SHA1()
  }
];

export const postQuantumAlgorithms = [
  {
    id: 'kyber',
    name: 'CRYSTALS-Kyber',
    algorithm: 'Kyber',
    category: 'post-quantum',
    description: '基于格的后量子密钥封装',
    instance: () => new Kyber(512)
  },
  {
    id: 'dilithium',
    name: 'CRYSTALS-Dilithium',
    algorithm: 'Dilithium',
    category: 'post-quantum',
    description: '基于格的后量子数字签名',
    instance: () => new Dilithium(2)
  },
  {
    id: 'sphincs',
    name: 'SPHINCS+',
    algorithm: 'SPHINCS+',
    category: 'post-quantum',
    description: '基于哈希的无状态签名'
  },
  {
    id: 'ntru',
    name: 'NTRU',
    algorithm: 'NTRU',
    category: 'post-quantum',
    description: '基于格的最短向量问题'
  },
  {
    id: 'xmss',
    name: 'XMSS',
    algorithm: 'XMSS',
    category: 'post-quantum',
    description: '扩展Merkle签名方案',
    instance: () => new XMSS(32, 20)
  },
  {
    id: 'xmss_mt',
    name: 'XMSS-MT',
    algorithm: 'XMSS_MT',
    category: 'post-quantum',
    description: '多树XMSS扩展',
    instance: () => new XMSS_MT(32, 40, 4)
  },
  {
    id: 'cmss',
    name: 'CMSS',
    algorithm: 'CMSS',
    category: 'post-quantum',
    description: 'Carboni-Merkle签名'
  },
  {
    id: 'hss',
    name: 'HSS',
    algorithm: 'HSS',
    category: 'post-quantum',
    description: '层次签名系统'
  }
];

export const getAlgorithmById = (id) => {
  const all = [
    ...symmetricAlgorithms,
    ...asymmetricAlgorithms,
    ...hashAlgorithms,
    ...postQuantumAlgorithms
  ];
  return all.find(algo => algo.id === id);
};