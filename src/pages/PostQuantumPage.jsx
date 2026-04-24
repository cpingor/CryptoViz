import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Atom, Scale, Hash } from 'lucide-react';
import './PageStyles.css';

const algorithms = [
  {
    id: 'kyber',
    name: 'CRYSTALS-Kyber',
    fullName: 'Key Encapsulation Mechanism',
    icon: Atom,
    description: '基于模格的后量子密钥封装机制，NIST标准',
    color: '#7c3aed',
    steps: ['密钥生成', '封装', '解封'],
    security: '抗量子计算攻击'
  },
  {
    id: 'dilithium',
    name: 'CRYSTALS-Dilithium',
    fullName: 'Digital Signature Algorithm',
    icon: Scale,
    description: '基于模格的数字签名算法，NIST后量子签名标准',
    color: '#2563eb',
    steps: ['参数生成', '签名生成', '签名验证'],
    security: '抗量子计算攻击'
  },
  {
    id: 'sphincs',
    name: 'SPHINCS+',
    fullName: 'Stateless Hash-Based Signature',
    icon: Hash,
    description: '基于哈希的无状态数字签名，安全性依赖于哈希函数的抗碰撞性',
    color: '#059669',
    steps: ['密钥生成', '签名', '验证'],
    security: '仅依赖哈希函数安全性'
  },
  {
    id: 'ntru',
    name: 'NTRU',
    fullName: 'Nth Degree Truncated Polynomial Ring',
    icon: Atom,
    description: '基于格中最短向量问题的后量子加密算法',
    color: '#d97706',
    steps: ['密钥生成', '加密', '解密'],
    security: '抗量子攻击，效率较高'
  },
  {
    id: 'xmss',
    name: 'XMSS',
    fullName: 'Extended Merkle Signature Scheme',
    icon: Hash,
    description: '基于Merkle树的后量子数字签名方案',
    color: '#9333ea',
    steps: ['密钥生成', '签名', '验证'],
    security: '抗量子攻击，状态化签名'
  },
  {
    id: 'xmss_mt',
    name: 'XMSS-MT',
    fullName: 'XMSS Multi-Tree',
    icon: Hash,
    description: 'XMSS的多树扩展，提高签名容量',
    color: '#7e22ce',
    steps: ['密钥生成', '签名', '验证'],
    security: '抗量子攻击，更高签名容量'
  },
  {
    id: 'cmss',
    name: 'CMSS',
    fullName: 'Cascade Merkle Signature Scheme',
    icon: Hash,
    description: '级联Merkle签名方案',
    color: '#6b21a8',
    steps: ['密钥生成', '签名', '验证'],
    security: '抗量子攻击'
  },
  {
    id: 'hss',
    name: 'HSS',
    fullName: 'Hierarchical Signature System',
    icon: Hash,
    description: '层次签名系统',
    color: '#581c87',
    steps: ['密钥生成', '签名', '验证'],
    security: '抗量子攻击'
  }
];

const PostQuantumPage = () => {
  return (
    <div className="post-quantum-page">
      <header className="page-header">
        <Link to="/" className="back-link">
          <ArrowLeft size={20} />
          返回首页
        </Link>
        <h1>⚛️ 后量子加密算法</h1>
        <p>能够抵抗量子计算攻击的新一代加密算法，为量子时代的信息安全做准备</p>
      </header>

      <div className="info-banner">
        <h3>🔮 为什么需要后量子加密？</h3>
        <p>
          量子计算机的快速发展对现有加密体系构成重大威胁。
          Shor算法的出现意味着一旦实用量子计算机诞生，当前RSA、ECC等主流非对称加密将被轻易破解。
          后量子密码学（Post-Quantum Cryptography）致力于开发能够抵抗量子攻击的新型加密算法。
        </p>
      </div>

      <div className="algorithms-grid">
        {algorithms.map((algo) => (
          <Link
            key={algo.id}
            to={`/algorithm/post-quantum/${algo.id}`}
            className="algorithm-card"
            style={{ '--accent-color': algo.color }}
          >
            <algo.icon className="algo-icon" size={64} />
            <h2>{algo.name}</h2>
            <p className="algo-fullname">{algo.fullName}</p>
            <p className="algo-description">{algo.description}</p>

            <div className="algo-info">
              <div className="info-section">
                <h4>核心步骤</h4>
                <div className="steps-preview">
                  {algo.steps.map((step, idx) => (
                    <span key={idx} className="step-tag">{step}</span>
                  ))}
                </div>
              </div>
              <div className="info-section">
                <h4>安全特性</h4>
                <p className="security-level">{algo.security}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default PostQuantumPage;