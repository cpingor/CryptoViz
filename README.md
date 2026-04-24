# CryptoViz - 加密算法可视化展示平台

一个交互式的加密算法学习与可视化平台，帮助用户深入理解各种加密技术的工作原理。

## 功能特点

- **详细步骤分解** - 每一个加密步骤都有详细的图形化展示和说明
- **实时交互** - 输入自定义数据，实时查看加密/解密过程
- **多种算法支持** - 涵盖对称、非对称、哈希和后量子加密算法

## 支持的算法

### 对称加密算法
| 算法 | 描述 |
|------|------|
| AES | 高级加密标准，目前最广泛使用的块密码 |
| DES | 数据加密标准，经典但已不安全 |
| 3DES | 三重DES，增强版DES |
| Blowfish | 自由开放的块密码算法 |
| SM4 | 国密对称加密算法 |

### 非对称加密算法
| 算法 | 描述 |
|------|------|
| RSA | 最为广泛使用的公钥加密算法 |
| DSA | 数字签名算法 |
| ECC | 椭圆曲线加密，更短的密钥 |
| SM2 | 国密非对称加密算法 |

### 哈希算法
| 算法 | 描述 |
|------|------|
| SHA-256 | SHA-2家族成员，安全性高 |
| SHA-3 | 最新哈希标准 |
| SM3 | 国密哈希算法 |
| MD5 | 消息摘要算法（已不安全） |
| SHA-1 | 旧版哈希标准（已不安全） |

### 后量子加密算法
| 算法 | 描述 |
|------|------|
| Kyber | 基于格的后量子密钥封装机制 |
| Dilithium | 基于格的后量子数字签名 |
| SPHINCS+ | 基于哈希的后量子签名 |
| XMSS | 扩展Merkle签名算法 |
| XMSS-MT | 多树XMSS |

## 技术栈

- **前端框架**: React 18
- **构建工具**: Vite 5
- **路由**: React Router 6
- **动画**: Framer Motion
- **图标**: Lucide React

## 运行项目

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

## 项目结构

```
src/
├── algorithms/      # 加密算法实现
│   ├── AES.js
│   ├── RSA.js
│   ├── Hash.js
│   ├── SM4.js
│   ├── PostQuantum.js
│   └── XMSS.js
├── pages/           # 页面组件
│   ├── HomePage.jsx
│   ├── SymmetricPage.jsx
│   ├── AsymmetricPage.jsx
│   ├── HashPage.jsx
│   ├── PostQuantumPage.jsx
│   └── AlgorithmDetail.jsx
├── App.jsx
└── main.jsx
```

## License

MIT
