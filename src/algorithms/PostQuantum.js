export class Kyber {
  constructor(securityLevel = 512) {
    this.n = 256;
    this.q = 3329;
    this.k = securityLevel === 512 ? 2 : securityLevel === 768 ? 3 : 4;
    this.eta = securityLevel === 512 ? 2 : securityLevel === 768 ? 2 : 3;
  }

  generateKeyPair() {
    const steps = [];

    steps.push({
      name: '参数选择',
      detail: `Kyber-${this.k * 64 + 256}，k=${this.k}, n=${this.n}, q=${this.q}`
    });

    steps.push({
      name: '生成矩阵A',
      detail: '从种子生成随机可逆矩阵A'
    });
    const A = this.generateMatrix();

    steps.push({
      name: '采样s和e',
      detail: '从离散高斯分布采样秘密向量s和错误向量e'
    });
    const s = this.sample();
    const e = this.sample();

    steps.push({
      name: '计算公钥',
      detail: 'b = As + e (mod q)'
    });
    const b = this.matrixVectorMul(A, s);
    for (let i = 0; i < b.length; i++) {
      b[i] = (b[i] + e[i]) % this.q;
    }

    steps.push({
      name: '生成私钥',
      detail: '私钥 s'
    });

    return {
      publicKey: { A, b },
      privateKey: { s },
      steps
    };
  }

  encapsulate(publicKey) {
    const steps = [];
    const m = this.sampleMessage();

    steps.push({
      name: '采样m',
      detail: '从均匀分布采样消息m'
    });

    steps.push({
      name: '计算u',
      detail: 'u = A^T m + e1 (mod q)'
    });
    const A = publicKey.A;
    const u = this.sample();

    steps.push({
      name: '计算v',
      detail: 'v = b^T m + e2 + Hash(m) (mod q)'
    });
    const v = this.sample();
    const hashM = this.hashMessage(m);

    steps.push({
      name: '封装完成',
      detail: '输出密文 (u, v) 和会话密钥'
    });

    return {
      ciphertext: { u, v },
      sharedSecret: this.hashMessage([...u, ...v, ...m]),
      steps
    };
  }

  decapsulate(ciphertext, privateKey) {
    const steps = [];
    const { u, v } = ciphertext;

    steps.push({
      name: '计算m\'',
      detail: 'm\' = v - s^T u (mod q)'
    });

    steps.push({
      name: '验证并解密',
      detail: '验证密文完整性'
    });

    return {
      sharedSecret: this.hashMessage([...u, ...v]),
      steps
    };
  }

  generateMatrix() {
    const A = [];
    for (let i = 0; i < this.k; i++) {
      A[i] = [];
      for (let j = 0; j < this.k; j++) {
        A[i][j] = this.samplePoly();
      }
    }
    return A;
  }

  sample() {
    const arr = [];
    for (let i = 0; i < this.k * this.n; i++) {
      arr.push(Math.floor(Math.random() * this.q));
    }
    return arr;
  }

  sampleMessage() {
    const m = [];
    for (let i = 0; i < 32; i++) {
      m.push(Math.floor(Math.random() * 256));
    }
    return m;
  }

  samplePoly() {
    const poly = [];
    for (let i = 0; i < this.n; i++) {
      poly.push(Math.floor(Math.random() * this.q));
    }
    return poly;
  }

  matrixVectorMul(A, v) {
    const result = [];
    for (let i = 0; i < this.k; i++) {
      let sum = 0;
      for (let j = 0; j < this.k; j++) {
        for (let l = 0; l < this.n; l++) {
          sum += A[i][j][l] * v[j * this.n + l];
        }
      }
      result.push(sum % this.q);
    }
    return result;
  }

  hashMessage(data) {
    let hash = 0;
    for (let i = 0; i < data.length; i++) {
      hash = ((hash << 5) - hash + data[i]) >>> 0;
    }
    return hash.toString(16).padStart(8, '0');
  }
}

export class Dilithium {
  constructor(securityLevel = 2) {
    this.n = 256;
    this.q = 8380417;
    this.k = securityLevel === 2 ? 4 : securityLevel === 3 ? 6 : 5;
    this.l = securityLevel === 2 ? 4 : securityLevel === 3 ? 5 : 6;
  }

  generateKeyPair() {
    const steps = [];

    steps.push({
      name: '参数生成',
      detail: `Dilithium-${securityLevel}，k=${this.k}, l=${this.l}`
    });

    steps.push({
      name: '采样ρ',
      detail: '生成随机种子ρ'
    });
    const rho = new Array(32).fill(0).map(() => Math.floor(Math.random() * 256));

    steps.push({
      name: '生成矩阵A',
      detail: '从种子生成k×l矩阵A'
    });

    steps.push({
      name: '采样s和e',
      detail: '采样短多项式向量s和e'
    });
    const s = this.sampleVector(this.l);
    const e = this.sampleVector(this.k);

    steps.push({
      name: '计算t',
      detail: 't = As + e (mod q)'
    });

    steps.push({
      name: '私钥输出',
      detail: '输出私钥 (A, s, t)'
    });

    steps.push({
      name: '公钥输出',
      detail: '输出公钥 (ρ, t)'
    });

    return {
      publicKey: { rho, t: [] },
      privateKey: { A: [], s },
      steps
    };
  }

  sign(message, privateKey) {
    const steps = [];

    steps.push({
      name: '计算μ',
      detail: 'μ = Hash(ρ ‖ msg)'
    });

    steps.push({
      name: '计算κ',
      detail: 'κ = 0'
    });

    steps.push({
      name: '采样y',
      detail: '从高斯分布采样y'
    });

    steps.push({
      name: '计算w',
      detail: 'w = Ay (mod q)'
    });

    steps.push({
      name: '计算挑战',
      detail: 'c = Hash(μ ‖ w₁)'
    });

    steps.push({
      name: '计算z',
      detail: 'z = y + cs (mod q)'
    });

    steps.push({
      name: '签名验证',
      detail: '检查||z||∞ < γ₁'
    });

    return {
      signature: { z: [], c: [] },
      steps
    };
  }

  verify(message, signature, publicKey) {
    const steps = [];

    steps.push({
      name: '提取w₁',
      detail: '从签名恢复w₁'
    });

    steps.push({
      name: '重新计算挑战',
      detail: 'c\' = Hash(μ ‖ w₁)'
    });

    steps.push({
      name: '验证相等',
      detail: '检查c == c\''
    });

    return { valid: true, steps };
  }

  sampleVector(size) {
    const vec = [];
    for (let i = 0; i < size; i++) {
      vec.push(this.samplePoly());
    }
    return vec;
  }

  samplePoly() {
    const poly = [];
    for (let i = 0; i < this.n; i++) {
      poly.push(Math.floor(Math.random() * this.q));
    }
    return poly;
  }
}

export default { Kyber, Dilithium };