import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Hash, Shield, FileDigit, CheckCircle } from 'lucide-react';
import './HashXMSSStyles.css';
const algorithms = [
  {
    id: 'sha256',
    name: 'SHA-256',
    fullName: 'Secure Hash Algorithm 256-bit',
    icon: Hash,
    description: 'SHA-2家族成员，生成256位哈希值，广泛应用于区块链和加密协议',
    color: '#059669',
    steps: ['消息预处理', '初始化哈希值', '消息扩展', '64轮压缩', '输出哈希'],
    outputSize: '256位 (32字节)'
  },
  {
    id: 'sha3',
    name: 'SHA-3',
    fullName: 'Secure Hash Algorithm 3 (Keccak)',
    icon: Shield,
    description: '最新SHA标准，基于海绵结构设计，具有高度的灵活性和安全性',
    color: '#7c3aed',
    steps: ['初始化状态', '吸收阶段', 'Keccak-f轮函数', '挤出阶段', '输出结果'],
    outputSize: '256/384/512位可选'
  },
  {
    id: 'sm3',
    name: 'SM3',
    fullName: 'Chinese National Hash Standard',
    icon: FileDigit,
    description: '中国国家密码管理局发布的哈希算法标准，输出256位哈希值',
    color: '#dc2626',
    steps: ['消息填充', '迭代压缩', '消息扩展', '链接变量更新', '输出哈希'],
    outputSize: '256位 (32字节)'
  },
  {
    id: 'md5',
    name: 'MD5',
    fullName: 'Message Digest Algorithm 5',
    icon: Hash,
    description: '产生128位哈希值，曾广泛使用，现已被发现存在碰撞漏洞',
    color: '#d97706',
    steps: ['消息填充', '初始化MD缓冲区', '4轮循环处理', '级联结果', '输出128位哈希'],
    outputSize: '128位 (16字节)'
  },
  {
    id: 'sha1',
    name: 'SHA-1',
    fullName: 'Secure Hash Algorithm 1',
    icon: CheckCircle,
    description: '产生160位哈希值，曾是行业标准，现已被逐步淘汰',
    color: '#0891b2',
    steps: ['消息预处理', '初始化5个链接变量', '80轮扩展压缩', '更新链接变量', '输出160位哈希'],
    outputSize: '160位 (20字节)'
  }
];

const HashPage = () => {
  return (
    <div className="hash-page">
      <header className="page-header">
        <Link to="/" className="back-link">
          <ArrowLeft size={20} />
          返回首页
        </Link>
        <h1>#️⃣ 哈希算法</h1>
        <p>哈希函数将任意长度的数据映射为固定长度的哈希值，广泛用于数据完整性验证、数字签名、密码存储等领域</p>
      </header>

      <div className="info-banner">
        <h3>📚 哈希算法特点</h3>
        <div className="features-grid">
          <div className="feature">
            <strong>单向性</strong>
            <span>从哈希值无法反推原始数据</span>
          </div>
          <div className="feature">
            <strong>抗碰撞性</strong>
            <span>难以找到两个不同输入产生相同输出</span>
          </div>
          <div className="feature">
            <strong>雪崩效应</strong>
            <span>输入微小变化导致输出显著不同</span>
          </div>
          <div className="feature">
            <strong>确定性</strong>
            <span>相同输入始终产生相同输出</span>
          </div>
        </div>
      </div>

      <div className="algorithms-grid">
        {algorithms.map((algo) => (
          <Link
            key={algo.id}
            to={`/algorithm/hash/${algo.id}`}
            className="algorithm-card"
            style={{ '--accent-color': algo.color }}
          >
            <algo.icon className="algo-icon" size={64} />
            <h2>{algo.name}</h2>
            <p className="algo-fullname">{algo.fullName}</p>
            <p className="algo-description">{algo.description}</p>

            <div className="algo-info">
              <div className="info-section">
                <h4>处理步骤</h4>
                <div className="steps-preview">
                  {algo.steps.map((step, idx) => (
                    <span key={idx} className="step-tag">{step}</span>
                  ))}
                </div>
              </div>
              <div className="info-section">
                <h4>输出长度</h4>
                <p className="output-size">{algo.outputSize}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HashPage;