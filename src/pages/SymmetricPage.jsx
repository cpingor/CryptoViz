import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Lock, Key, Shield, Zap } from 'lucide-react';
import './PageStyles.css';

const algorithms = [
  {
    id: 'aes',
    name: 'AES',
    fullName: 'Advanced Encryption Standard',
    icon: Lock,
    description: '高级加密标准，美国政府采用的区块加密标准',
    color: '#4f46e5',
    steps: ['密钥扩展', '初始轮', '9轮迭代', '最终轮'],
    security: '256位密钥，极高安全性'
  },
  {
    id: 'des',
    name: 'DES',
    fullName: 'Data Encryption Standard',
    icon: Shield,
    description: '数据加密标准，曾经最广泛使用的对称加密算法',
    color: '#0891b2',
    steps: ['IP置换', '16轮Feistel', 'IP逆置换'],
    security: '56位密钥，已不安全'
  },
  {
    id: '3des',
    name: '3DES',
    fullName: 'Triple DES',
    icon: Shield,
    description: '三重DES，用三个密钥增强DES的安全性',
    color: '#059669',
    steps: ['密钥1加密', '密钥2解密', '密钥3加密'],
    security: '168位密钥，安全性中等'
  },
  {
    id: 'blowfish',
    name: 'Blowfish',
    fullName: 'Blowfish',
    icon: Zap,
    description: '自由开放的块密码算法，适合替代DES',
    color: '#d97706',
    steps: ['密钥扩展', 'Feistel网络18轮', '输出白化'],
    security: '448位密钥，高安全性'
  },
  {
    id: 'sm4',
    name: 'SM4',
    fullName: 'Chinese National Encryption Algorithm',
    icon: Key,
    description: '中国国家密码管理局发布的对称加密算法',
    color: '#dc2626',
    steps: ['32轮迭代', '非线性变换', '线性变换'],
    security: '128位密钥，国密标准'
  }
];

const SymmetricPage = () => {
  return (
    <div className="symmetric-page">
      <header className="page-header">
        <Link to="/" className="back-link">
          <ArrowLeft size={20} />
          返回首页
        </Link>
        <h1>🔐 对称加密算法</h1>
        <p>对称加密使用相同的密钥进行加密和解密，计算效率高，适合大量数据加密</p>
      </header>

      <div className="algorithms-grid">
        {algorithms.map((algo) => (
          <Link
            key={algo.id}
            to={`/algorithm/symmetric/${algo.id}`}
            className="algorithm-card"
            style={{ '--accent-color': algo.color }}
          >
            <algo.icon className="algo-icon" size={64} />
            <h2>{algo.name}</h2>
            <p className="algo-fullname">{algo.fullName}</p>
            <p className="algo-description">{algo.description}</p>

            <div className="algo-info">
              <div className="info-section">
                <h4>加密步骤</h4>
                <div className="steps-preview">
                  {algo.steps.map((step, idx) => (
                    <span key={idx} className="step-tag">{step}</span>
                  ))}
                </div>
              </div>
              <div className="info-section">
                <h4>安全级别</h4>
                <p className="security-level">{algo.security}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SymmetricPage;