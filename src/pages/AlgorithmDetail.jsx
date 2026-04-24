import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Play, Pause, SkipForward, Settings, Info } from 'lucide-react';

const algorithmConfigs = {
  aes: {
    name: 'AES',
    steps: [
      { id: 1, name: '密钥扩展', description: '从原始密钥生成各轮密钥', duration: 1000 },
      { id: 2, name: '初始轮密钥加', description: '将状态与第一轮密钥异或', duration: 800 },
      { id: 3, name: '字节替换', description: '使用S盒进行非线性替换', duration: 600 },
      { id: 4, name: '行移位', description: '对状态矩阵的行进行循环移位', duration: 600 },
      { id: 5, name: '列混淆', description: '在GF(2^8)域上进行矩阵乘法', duration: 1000 },
      { id: 6, name: '轮密钥加', description: '将状态与当前轮密钥异或', duration: 600 },
      { id: 7, name: '最终轮', description: '最后一代替列混淆步骤', duration: 800 }
    ],
    visualizations: {
      '密钥扩展': { type: 'keyExpansion' },
      '初始轮密钥加': { type: 'xorOperation', color: '#4f46e5' },
      '字节替换': { type: 'sboxLookup' },
      '行移位': { type: 'shiftRows' },
      '列混淆': { type: 'mixColumns' },
      '轮密钥加': { type: 'xorOperation', color: '#059669' },
      '最终轮': { type: 'finalRound' }
    }
  },
  rsa: {
    name: 'RSA',
    steps: [
      { id: 1, name: '选择质数p', description: '随机选择大质数p', duration: 500 },
      { id: 2, name: '选择质数q', description: '随机选择另一个大质数q', duration: 500 },
      { id: 3, name: '计算n=p×q', description: '计算模数n', duration: 600 },
      { id: 4, name: '计算φ(n)', description: '计算欧拉函数φ(n)=(p-1)(q-1)', duration: 800 },
      { id: 5, name: '选择e', description: '选择与φ(n)互质的整数e', duration: 600 },
      { id: 6, name: '计算d', description: '计算e的模反元素d', duration: 1000 },
      { id: 7, name: '公钥(n,e)', description: '公钥是(n, e)', duration: 400 },
      { id: 8, name: '私钥(n,d)', description: '私钥是(n, d)', duration: 400 }
    ],
    visualizations: {
      '选择质数p': { type: 'primeSelection' },
      '选择质数q': { type: 'primeSelection' },
      '计算n=p×q': { type: 'multiplication' },
      '计算φ(n)': { type: 'eulerTotient' },
      '选择e': { type: 'coprimeSelection' },
      '计算d': { type: 'modInverse' }
    }
  },
  sm4: {
    name: 'SM4',
    steps: [
      { id: 1, name: '密钥扩展', description: '使用非线性迭代生成轮密钥', duration: 1000 },
      { id: 2, name: '输入分组', description: '将128位明文分为4个32位字', duration: 600 },
      { id: 3, name: '初始白化', description: '与 whitening key 异或', duration: 600 },
      { id: 4, name: '32轮迭代', description: '执行32轮非线性迭代', duration: 1200 },
      { id: 5, name: '反序变换R', description: '对最后状态进行反序变换', duration: 600 },
      { id: 6, name: '输出密文', description: '得到128位密文', duration: 600 }
    ],
    visualizations: {
      '密钥扩展': { type: 'sm4KeyExpansion' },
      '输入分组': { type: 'dataGrouping' },
      '初始白化': { type: 'xorOperation', color: '#dc2626' },
      '32轮迭代': { type: 'sm4Iteration' },
      '反序变换R': { type: 'reverseTransform' },
      '输出密文': { type: 'output' }
    }
  },
  kyber: {
    name: 'CRYSTALS-Kyber',
    steps: [
      { id: 1, name: '参数选择', description: '选择安全级别和多项式次数', duration: 600 },
      { id: 2, name: '密钥生成', description: '生成公私钥对', duration: 1200 },
      { id: 3, name: '采样', description: '从离散高斯分布采样', duration: 1000 },
      { id: 4, name: '编码', description: '将多项式编码为字节', duration: 800 },
      { id: 5, name: '封装', description: '使用公钥封装会话密钥', duration: 1000 },
      { id: 6, name: '解封', description: '使用私钥解封获取会话密钥', duration: 1000 }
    ],
    visualizations: {
      '参数选择': { type: 'parameterSelection' },
      '密钥生成': { type: 'latticeKeyGen' },
      '采样': { type: 'gaussianSampling' },
      '编码': { type: 'polyEncoding' },
      '封装': { type: 'encapsulation' },
      '解封': { type: 'decapsulation' }
    }
  },
  sha256: {
    name: 'SHA-256',
    steps: [
      { id: 1, name: '消息预处理', description: '添加填充位使消息长度为512位的倍数', duration: 800 },
      { id: 2, name: '初始化哈希值', description: '设置8个初始工作变量', duration: 600 },
      { id: 3, name: '消息扩展', description: '将16个字扩展为64个字的调度数组', duration: 1000 },
      { id: 4, name: '64轮压缩', description: '更新工作变量a-h进行64轮迭代', duration: 1500 },
      { id: 5, name: '更新哈希值', description: '将压缩结果加到当前哈希值', duration: 600 },
      { id: 6, name: '输出结果', description: '连接所有哈希值生成最终摘要', duration: 600 }
    ],
    visualizations: {
      '消息预处理': { type: 'messagePadding' },
      '初始化哈希值': { type: 'initHash' },
      '消息扩展': { type: 'messageSchedule' },
      '64轮压缩': { type: 'compressionRound' },
      '更新哈希值': { type: 'updateHash' },
      '输出结果': { type: 'finalizeHash' }
    }
  },
  sha3: {
    name: 'SHA-3',
    steps: [
      { id: 1, name: '初始化状态', description: '初始化1600位状态数组', duration: 600 },
      { id: 2, name: '吸收阶段', description: '将消息吸收到状态中', duration: 1000 },
      { id: 3, name: 'Keccak-f轮函数', description: '执行24轮置换操作', duration: 1500 },
      { id: 4, name: '挤出阶段', description: '从状态中挤出输出字节', duration: 800 },
      { id: 5, name: '输出结果', description: '生成最终哈希值', duration: 600 }
    ],
    visualizations: {
      '初始化状态': { type: 'initState' },
      '吸收阶段': { type: 'absorption' },
      'Keccak-f轮函数': { type: 'keccakRound' },
      '挤出阶段': { type: 'squeezing' },
      '输出结果': { type: 'finalizeHash' }
    }
  },
  sm3: {
    name: 'SM3',
    steps: [
      { id: 1, name: '消息填充', description: '添加填充位和长度信息', duration: 800 },
      { id: 2, name: '迭代压缩初始化', description: '初始化8个链接变量', duration: 600 },
      { id: 3, name: '消息扩展', description: '生成132个字W和W\'', duration: 1000 },
      { id: 4, name: '64轮迭代压缩', description: '执行64轮非线性迭代', duration: 1500 },
      { id: 5, name: '输出哈希', description: '连接所有链接变量生成哈希', duration: 600 }
    ],
    visualizations: {
      '消息填充': { type: 'messagePadding' },
      '迭代压缩初始化': { type: 'initVars' },
      '消息扩展': { type: 'sm3Expand' },
      '64轮迭代压缩': { type: 'sm3Round' },
      '输出哈希': { type: 'finalizeHash' }
    }
  },
  md5: {
    name: 'MD5',
    steps: [
      { id: 1, name: '消息填充', description: '填充消息至512位倍数', duration: 800 },
      { id: 2, name: '初始化MD缓冲区', description: '初始化4个32位寄存器A,B,C,D', duration: 600 },
      { id: 3, name: '4轮循环处理', description: '每轮16步，共64步非线性函数', duration: 1500 },
      { id: 4, name: '级联结果', description: '将A,B,C,D级联为128位输出', duration: 600 },
      { id: 5, name: '输出结果', description: '生成最终128位哈希值', duration: 600 }
    ],
    visualizations: {
      '消息填充': { type: 'messagePadding' },
      '初始化MD缓冲区': { type: 'initMDBuffer' },
      '4轮循环处理': { type: 'md5Rounds' },
      '级联结果': { type: 'concatenate' },
      '输出结果': { type: 'finalizeHash' }
    }
  },
  sha1: {
    name: 'SHA-1',
    steps: [
      { id: 1, name: '消息预处理', description: '填充消息并添加长度', duration: 800 },
      { id: 2, name: '初始化链接变量', description: '设置5个32位工作变量', duration: 600 },
      { id: 3, name: '80轮扩展压缩', description: '消息扩展后进行80轮压缩', duration: 1500 },
      { id: 4, name: '更新链接变量', description: '将压缩结果加到当前值', duration: 600 },
      { id: 5, name: '输出结果', description: '生成最终160位哈希值', duration: 600 }
    ],
    visualizations: {
      '消息预处理': { type: 'messagePadding' },
      '初始化链接变量': { type: 'initLinks' },
      '80轮扩展压缩': { type: 'sha1Rounds' },
      '更新链接变量': { type: 'updateLinks' },
      '输出结果': { type: 'finalizeHash' }
    }
  },
  xmss: {
    name: 'XMSS',
    steps: [
      { id: 1, name: '参数初始化', description: '设置树高度h和安全参数n', duration: 600 },
      { id: 2, name: '生成随机种子', description: '生成私钥种子和随机数', duration: 800 },
      { id: 3, name: '构建Merkle树', description: '从叶节点向上构建哈希树', duration: 1200 },
      { id: 4, name: '选择叶节点', description: '根据签名索引选择对应叶节点', duration: 600 },
      { id: 5, name: '生成认证路径', description: '收集从叶节点到根的兄弟姐妹节点', duration: 1000 },
      { id: 6, name: '输出签名', description: '组合WOTS+签名和认证路径', duration: 600 }
    ],
    visualizations: {
      '参数初始化': { type: 'initParams' },
      '生成随机种子': { type: 'genSeed' },
      '构建Merkle树': { type: 'buildTree' },
      '选择叶节点': { type: 'selectLeaf' },
      '生成认证路径': { type: 'authPath' },
      '输出签名': { type: 'outputSig' }
    }
  },
  xmss_mt: {
    name: 'XMSS-MT',
    steps: [
      { id: 1, name: '参数初始化', description: '设置总高度h和树数量d', duration: 600 },
      { id: 2, name: '生成主种子', description: '生成用于所有子树的主种子', duration: 800 },
      { id: 3, name: '构建子树', description: '并行构建d棵高度h/d的XMSS树', duration: 1500 },
      { id: 4, name: '收集子树根', description: '收集所有子树的根节点', duration: 600 },
      { id: 5, name: '构建顶级树', description: '用子树根构建顶级Merkle树', duration: 1200 },
      { id: 6, name: '输出公钥', description: '生成包含所有根的公钥', duration: 600 }
    ],
    visualizations: {
      '参数初始化': { type: 'initMTParams' },
      '生成主种子': { type: 'genMainSeed' },
      '构建子树': { type: 'buildSubtrees' },
      '收集子树根': { type: 'collectRoots' },
      '构建顶级树': { type: 'buildTopTree' },
      '输出公钥': { type: 'outputPK' }
    }
  },
  cmss: {
    name: 'CMSS',
    steps: [
      { id: 1, name: '参数初始化', description: '设置级联参数', duration: 600 },
      { id: 2, name: '生成密钥对', description: '生成多个XMSS密钥对', duration: 1000 },
      { id: 3, name: '构建级联结构', description: '组织多个XMSS树为级联结构', duration: 1200 },
      { id: 4, name: '签名生成', description: '使用当前活动树生成签名', duration: 800 },
      { id: 5, name: '树切换', description: '当前树用完后切换到下一棵树', duration: 600 },
      { id: 6, name: '签名验证', description: '验证CMSS签名', duration: 800 }
    ],
    visualizations: {
      '参数初始化': { type: 'initParams' },
      '生成密钥对': { type: 'keyGen' },
      '构建级联结构': { type: 'buildCascade' },
      '签名生成': { type: 'signGen' },
      '树切换': { type: 'treeSwitch' },
      '签名验证': { type: 'verify' }
    }
  },
  hss: {
    name: 'HSS',
    steps: [
      { id: 1, name: '参数初始化', description: '设置层次参数', duration: 600 },
      { id: 2, name: '生成层次密钥', description: '生成多层密钥结构', duration: 1200 },
      { id: 3, name: '签名生成', description: '使用最低层密钥生成签名', duration: 800 },
      { id: 4, name: '密钥更新', description: '签名后更新密钥', duration: 600 },
      { id: 5, name: '层次验证', description: '通过层次结构验证签名', duration: 1000 },
      { id: 6, name: '安全性保证', description: '基于哈希函数安全性', duration: 600 }
    ],
    visualizations: {
      '参数初始化': { type: 'initParams' },
      '生成层次密钥': { type: 'hierKeyGen' },
      '签名生成': { type: 'signGen' },
      '密钥更新': { type: 'keyUpdate' },
      '层次验证': { type: 'hierVerify' },
      '安全性保证': { type: 'security' }
    }
  }
};

const AlgorithmDetail = () => {
  const { category, id } = useParams();
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [inputText, setInputText] = useState('Hello World');
  const [showSettings, setShowSettings] = useState(false);

  const config = algorithmConfigs[id] || algorithmConfigs.aes;
  const steps = config.steps;

  useEffect(() => {
    let interval;
    if (isPlaying && currentStep < steps.length - 1) {
      interval = setInterval(() => {
        setCurrentStep((prev) => prev + 1);
      }, steps[currentStep]?.duration || 1000);
    } else {
      setIsPlaying(false);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentStep, steps]);

  const handlePlay = () => {
    if (currentStep >= steps.length - 1) {
      setCurrentStep(0);
    }
    setIsPlaying(true);
  };

  const handlePause = () => setIsPlaying(false);

  const handleSkip = () => {
    setIsPlaying(false);
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStep(0);
  };

  const getBackLink = () => {
    switch (category) {
      case 'symmetric': return '/symmetric';
      case 'asymmetric': return '/asymmetric';
      case 'post-quantum': return '/post-quantum';
      case 'hash': return '/hash';
      case 'hash-based': return '/hash-based';
      default: return '/';
    }
  };

  return (
    <div className="algorithm-detail">
      <header className="detail-header">
        <Link to={getBackLink()} className="back-link">
          <ArrowLeft size={20} />
          返回列表
        </Link>
        <h1>{config.name}</h1>
        <div className="header-actions">
          <button className="icon-btn" onClick={() => setShowSettings(!showSettings)}>
            <Settings size={20} />
          </button>
        </div>
      </header>

      <div className="visualization-container">
        <div className="visualization-panel">
          <div className="visualization-placeholder">
            <div className="step-visualization">
              <h3>{steps[currentStep]?.name}</h3>
              <p>{steps[currentStep]?.description}</p>
              <div className="visual-element">
                {id === 'aes' && currentStep === 2 && <div className="sbox-demo">S盒查找</div>}
                {id === 'aes' && currentStep === 3 && <div className="shiftrows-demo">行移位示意</div>}
                {id === 'rsa' && currentStep < 2 && <div className="prime-demo">质数 p/q</div>}
                {id === 'rsa' && currentStep >= 2 && currentStep < 6 && <div className="math-demo">数学运算</div>}
              </div>
            </div>
          </div>
        </div>

        <div className="input-panel">
          <h3>输入数据</h3>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="输入要加密的文本..."
            className="input-textarea"
          />
        </div>
      </div>

      <div className="controls-panel">
        <div className="step-info">
          <span className="step-counter">步骤 {currentStep + 1} / {steps.length}</span>
          <div className="step-progress">
            {steps.map((_, idx) => (
              <div
                key={idx}
                className={`progress-dot ${idx <= currentStep ? 'active' : ''}`}
                onClick={() => setCurrentStep(idx)}
              />
            ))}
          </div>
        </div>

        <div className="playback-controls">
          <button onClick={handleReset} className="control-btn">重置</button>
          {isPlaying ? (
            <button onClick={handlePause} className="control-btn primary">
              <Pause size={20} />
            </button>
          ) : (
            <button onClick={handlePlay} className="control-btn primary">
              <Play size={20} />
            </button>
          )}
          <button onClick={handleSkip} className="control-btn">
            <SkipForward size={20} />
            跳过
          </button>
        </div>
      </div>

      <div className="steps-timeline">
        {steps.map((step, idx) => (
          <div
            key={step.id}
            className={`step-card ${idx === currentStep ? 'active' : ''} ${idx < currentStep ? 'completed' : ''}`}
            onClick={() => {
              setCurrentStep(idx);
              setIsPlaying(false);
            }}
          >
            <div className="step-number">{idx + 1}</div>
            <div className="step-content">
              <h4>{step.name}</h4>
              <p>{step.description}</p>
            </div>
          </div>
        ))}
      </div>

      {showSettings && (
        <div className="settings-panel">
          <h3><Info size={20} /> 算法参数设置</h3>
          <div className="settings-grid">
            <label>
              密钥长度
              <select defaultValue="128">
                <option value="128">128位</option>
                <option value="192">192位</option>
                <option value="256">256位</option>
              </select>
            </label>
            <label>
              动画速度
              <select defaultValue="normal">
                <option value="slow">慢速</option>
                <option value="normal">正常</option>
                <option value="fast">快速</option>
              </select>
            </label>
          </div>
        </div>
      )}
    </div>
  );
};

export default AlgorithmDetail;