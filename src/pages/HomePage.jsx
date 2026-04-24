import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Lock, Key, Atom, Hash } from 'lucide-react';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-page">
      <header className="hero-section">
        <h1>🛡️ 加密算法可视化展示平台</h1>
        <p className="subtitle">深入理解加密技术的每一个步骤</p>
      </header>

      <div className="categories-grid">
        <Link to="/symmetric" className="category-card symmetric">
          <Lock className="category-icon" />
          <h2>对称加密算法</h2>
          <p>AES、DES、SM4等</p>
          <ul className="algorithm-list">
            <li>🔐 AES - 高级加密标准</li>
            <li>🔐 DES - 数据加密标准</li>
            <li>🔐 3DES - 三重DES</li>
            <li>🔐 Blowfish</li>
            <li>🔐 SM4 - 国密算法</li>
          </ul>
        </Link>

        <Link to="/asymmetric" className="category-card asymmetric">
          <Key className="category-icon" />
          <h2>非对称加密算法</h2>
          <p>RSA、ECC、SM2等</p>
          <ul className="algorithm-list">
            <li>🔑 RSA - RSA加密</li>
            <li>🔑 DSA - 数字签名算法</li>
            <li>🔑 ECC - 椭圆曲线加密</li>
            <li>🔑 SM2 - 国密非对称</li>
          </ul>
        </Link>

        <Link to="/hash" className="category-card hash">
          <Hash className="category-icon" />
          <h2>哈希算法</h2>
          <p>SHA-256、SM3、MD5等</p>
          <ul className="algorithm-list">
            <li>#️⃣ SHA-256 - 安全哈希</li>
            <li>#️⃣ SHA-3 - 最新标准</li>
            <li>#️⃣ SM3 - 国密哈希</li>
            <li>#️⃣ MD5 - 消息摘要</li>
            <li>#️⃣ SHA-1 - 旧版标准</li>
          </ul>
        </Link>

        <Link to="/post-quantum" className="category-card post-quantum">
          <Atom className="category-icon" />
          <h2>后量子加密算法</h2>
          <p>抗量子计算攻击</p>
          <ul className="algorithm-list">
            <li>⚛️ Kyber - 基于格</li>
            <li>⚛️ Dilithium - 数字签名</li>
            <li>⚛️ SPHINCS+ - 基于哈希</li>
            <li>⚛️ XMSS - 扩展Merkle签名</li>
            <li>⚛️ XMSS-MT - 多树XMSS</li>
          </ul>
        </Link>
      </div>

      <section className="features-section">
        <h2>✨ 核心特性</h2>
        <div className="features-grid">
          <div className="feature-item">
            <Shield size={48} />
            <h3>详细步骤分解</h3>
            <p>每一个加密步骤都有详细的图形化展示和说明</p>
          </div>
          <div className="feature-item">
            <Lock size={48} />
            <h3>实时交互</h3>
            <p>输入自定义数据，实时查看加密/解密过程</p>
          </div>
          <div className="feature-item">
            <Key size={48} />
            <h3>密钥可视化</h3>
            <p>直观展示密钥生成和使用过程</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;