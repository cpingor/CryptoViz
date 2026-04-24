import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Key, FileSignature, GitBranch, Shield } from 'lucide-react';
import './PageStyles.css';

const algorithms = [
  {
    id: 'rsa',
    name: 'RSA',
    fullName: 'Rivest-Shamir-Adleman',
    icon: Key,
    description: '最早广泛应用的非对称加密算法，基于大数分解难题',
    color: '#4f46e5',
    steps: ['密钥生成', '公钥加密', '私钥解密'],
    security: '基于整数分解，2048位以上安全'
  },
  {
    id: 'dsa',
    name: 'DSA',
    fullName: 'Digital Signature Algorithm',
    icon: FileSignature,
    description: '美国联邦信息处理标准，用于数字签名',
    color: '#0891b2',
    steps: ['参数生成', '签名生成', '签名验证'],
    security: '基于离散对数，安全性较高'
  },
  {
    id: 'ecc',
    name: 'ECC',
    fullName: 'Elliptic Curve Cryptography',
    icon: GitBranch,
    description: '椭圆曲线密码学，用更短的密钥实现同等安全性',
    color: '#059669',
    steps: ['曲线选择', '密钥对生成', '点运算'],
    security: '160位ECC ≈ 1024位RSA'
  },
  {
    id: 'sm2',
    name: 'SM2',
    fullName: 'Chinese ECC Standard',
    icon: Shield,
    description: '基于椭圆曲线的国产非对称密码算法标准',
    color: '#dc2626',
    steps: ['系统参数', '密钥生成', '签名算法', '加密算法'],
    security: '256位椭圆曲线，国密标准'
  }
];

const AsymmetricPage = () => {
  return (
    <div className="asymmetric-page">
      <header className="page-header">
        <Link to="/" className="back-link">
          <ArrowLeft size={20} />
          返回首页
        </Link>
        <h1>🔑 非对称加密算法</h1>
        <p>非对称加密使用公钥和私钥配对进行加密解密，解决了密钥分发难题</p>
      </header>

      <div className="algorithms-grid">
        {algorithms.map((algo) => (
          <Link
            key={algo.id}
            to={`/algorithm/asymmetric/${algo.id}`}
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

export default AsymmetricPage;