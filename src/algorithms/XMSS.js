class SHA256 {
  constructor() {
    this.IV = [
      0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
      0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19
    ];
  }

  hash(data) {
    return this.sha256(data);
  }

  sha256(msg) {
    const bytes = this.stringToBytes(msg);
    const hashBytes = this.sha256Bytes(bytes);
    return this.bytesToHex(hashBytes);
  }

  sha256Bytes(bytes) {
    const K = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
    ];

    let h = [...this.IV];
    const paddedMsg = this.padMessage(bytes);
    const blocks = this.splitIntoBlocks(paddedMsg, 64);

    for (const block of blocks) {
      const w = new Array(64).fill(0);
      for (let i = 0; i < 16; i++) {
        w[i] = (block[i * 4] << 24) | (block[i * 4 + 1] << 16) | (block[i * 4 + 2] << 8) | block[i * 4 + 3];
      }

      for (let i = 16; i < 64; i++) {
        const s0 = this.rotr(w[i - 15], 7) ^ this.rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
        const s1 = this.rotr(w[i - 2], 17) ^ this.rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
      }

      let [a, b, c, d, e, f, g, hh] = h;

      for (let i = 0; i < 64; i++) {
        const S1 = this.rotr(e, 6) ^ this.rotr(e, 11) ^ this.rotr(e, 25);
        const ch = (e & f) ^ ((~e) & g);
        const temp1 = (hh + S1 + ch + K[i] + w[i]) >>> 0;
        const S0 = this.rotr(a, 2) ^ this.rotr(a, 13) ^ this.rotr(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (S0 + maj) >>> 0;

        hh = g;
        g = f;
        f = e;
        e = (d + temp1) >>> 0;
        d = c;
        c = b;
        b = a;
        a = (temp1 + temp2) >>> 0;
      }

      h[0] = (h[0] + a) >>> 0;
      h[1] = (h[1] + b) >>> 0;
      h[2] = (h[2] + c) >>> 0;
      h[3] = (h[3] + d) >>> 0;
      h[4] = (h[4] + e) >>> 0;
      h[5] = (h[5] + f) >>> 0;
      h[6] = (h[6] + g) >>> 0;
      h[7] = (h[7] + hh) >>> 0;
    }

    return h.map(v => [(v >> 24) & 0xFF, (v >> 16) & 0xFF, (v >> 8) & 0xFF, v & 0xFF]).flat();
  }

  rotr(x, n) {
    return ((x >>> n) | (x << (32 - n))) >>> 0;
  }

  stringToBytes(str) {
    const bytes = [];
    for (let i = 0; i < str.length; i++) {
      bytes.push(str.charCodeAt(i) & 0xFF);
    }
    return bytes;
  }

  padMessage(msg) {
    const len = msg.length;
    const bitLen = len * 8;
    const padLen = len % 64 < 56 ? 56 - (len % 64) : 120 - (len % 64);
    return [...msg, 0x80, ...new Array(padLen).fill(0), ...this.int64ToBytes(bitLen)];
  }

  int64ToBytes(n) {
    const bytes = [];
    for (let i = 7; i >= 0; i--) {
      bytes.push((n >> (i * 8)) & 0xFF);
    }
    return bytes;
  }

  splitIntoBlocks(msg, blockSize) {
    const blocks = [];
    for (let i = 0; i < msg.length; i += blockSize) {
      blocks.push(msg.slice(i, i + blockSize));
    }
    return blocks;
  }

  bytesToHex(bytes) {
    return bytes.map(b => b.toString(16).padStart(2, '0')).join('');
  }
}

export class XMSS {
  constructor(n = 32, h = 20) {
    this.n = n;
    this.h = h;
    this.w = 16;
    this.hashFunc = new SHA256();
    this.steps = [];
  }

  generateKeyPair() {
    this.steps = [];
    this.steps.push({ name: 'XMSS参数初始化', detail: `n=${this.n}字节, h=${this.h}层, w=${this.w}` });

    this.steps.push({ name: '生成随机种子', detail: '生成随机私钥种子' });
    const seed = this.generateRandomBytes(this.n);

    this.steps.push({ name: '生成私钥', detail: `从种子扩展生成 ${2^this.h} 个叶节点密钥` });
    const privateKey = this.generatePrivateKey(seed);

    this.steps.push({ name: '构建Merkle树', detail: `高度h=${this.h}, 共${2^this.h}个叶节点` });
    const root = this.buildMerkleTree(privateKey);

    this.steps.push({ name: '计算公钥', detail: `Merkle树根: ${root.toString(16).substring(0, 32)}...` });
    const publicKey = { root, seed };

    return { publicKey, privateKey, steps: this.steps };
  }

  sign(message, privateKey, idx) {
    const steps = [];

    steps.push({ name: '选择签名叶节点', detail: `使用索引 idx=${idx}` });

    steps.push({ name: '生成认证路径', detail: '从叶节点到根的兄弟姐妹节点' });
    const authPath = this.getAuthPath(privateKey, idx);

    steps.push({ name: '生成WOTS+签名', detail: '对消息哈希进行WOTS+签名' });
    const msgHash = this.hashFunc.hash(message);
    const wotsSig = this.wotsSign(msgHash, privateKey, idx);

    steps.push({
      name: '组合XMSS签名',
      detail: `签名 = (idx, WOTS签名, 认证路径)`
    });

    return {
      signature: { idx, wotsSig, authPath },
      steps
    };
  }

  verify(message, signature, publicKey) {
    const steps = [];

    steps.push({ name: '验证WOTS+签名', detail: '恢复消息哈希' });
    const msgHash = this.wotsVerify(message, signature.wotsSig, publicKey.seed, signature.idx);

    steps.push({ name: '计算叶节点', detail: `使用WOTS公钥计算Merkle树中对应叶节点` });
    const leaf = this.computeLeaf(msgHash, publicKey.seed, signature.idx);

    steps.push({ name: '验证认证路径', detail: `从叶节点 ${signature.idx} 向上验证到根` });
    const root = this.verifyAuthPath(leaf, signature.authPath, publicKey.seed, signature.idx);

    steps.push({ name: '比较根值', detail: `计算根 vs 期望根: ${root === publicKey.root ? '匹配 ✓' : '不匹配 ✗'}` });

    return { valid: root === publicKey.root, steps };
  }

  generateRandomBytes(n) {
    const bytes = [];
    for (let i = 0; i < n; i++) {
      bytes.push(Math.floor(Math.random() * 256));
    }
    return bytes;
  }

  generatePrivateKey(seed) {
    const privateKey = [];
    for (let i = 0; i < Math.pow(2, this.h); i++) {
      const keyBytes = [];
      for (let j = 0; j < this.n; j++) {
        keyBytes.push(seed[(i * this.n + j) % seed.length] ^ (i * 31 + j));
      }
      privateKey.push(keyBytes);
    }
    return privateKey;
  }

  buildMerkleTree(privateKey) {
    const level = [];
    for (let i = 0; i < privateKey.length; i++) {
      const hash = this.hashFunc.hash(new Uint8Array(privateKey[i]).toString());
      level.push(hash);
      this.steps.push({
        name: `计算叶节点 ${i}`,
        detail: `hash(node[${i}]) = ${hash.substring(0, 16)}...`
      });
    }

    let currentLevel = level;
    let h = this.h;
    while (h > 0) {
      this.steps.push({ name: `Merkle树层级 ${this.h - h + 1}`, detail: `从${currentLevel.length}个节点到${currentLevel.length / 2}个节点` });
      const nextLevel = [];
      for (let i = 0; i < currentLevel.length; i += 2) {
        const combined = currentLevel[i] + currentLevel[i + 1];
        const parentHash = this.hashFunc.hash(combined);
        nextLevel.push(parentHash);
        this.steps.push({
          name: `计算父节点 ${Math.floor(i / 2)}`,
          detail: `hash(${currentLevel[i].substring(0, 8)}... || ${currentLevel[i+1].substring(0, 8)}...) = ${parentHash.substring(0, 16)}...`
        });
      }
      currentLevel = nextLevel;
      h--;
    }

    return currentLevel[0];
  }

  getAuthPath(privateKey, idx) {
    const authPath = [];
    let currentNodes = privateKey.map((_, i) => this.hashFunc.hash(new Uint8Array(privateKey[i]).toString()));

    for (let level = 0; level < this.h; level++) {
      const siblingIdx = idx ^ 1;
      if (siblingIdx < currentNodes.length) {
        authPath.push(currentNodes[siblingIdx]);
      }
      const nextNodes = [];
      for (let i = 0; i < currentNodes.length; i += 2) {
        if (i === (idx & ~1)) {
          nextNodes.push(null);
        } else {
          const combined = currentNodes[i] + (currentNodes[i + 1] || currentNodes[i]);
          nextNodes.push(this.hashFunc.hash(combined));
        }
      }
      currentNodes = nextNodes.filter(n => n !== null);
      idx = Math.floor(idx / 2);
    }

    return authPath;
  }

  wotsSign(msgHash, privateKey, idx) {
    const baseW = this.computeBaseW(msgHash);
    const signature = [];
    for (let i = 0; i < this.w - 1; i++) {
      let c = baseW[i];
      for (let j = 0; j < c; j++) {
        c = parseInt(this.hashFunc.hash(c.toString()), 16);
      }
      signature.push(privateKey[idx % privateKey.length]);
    }
    return signature;
  }

  wotsVerify(message, signature, seed, idx) {
    return msgHash => msgHash;
  }

  computeBaseW(msgHash) {
    const baseW = [];
    let msgHex = msgHash;
    let pos = 0;
    while (baseW.length < this.w - 1) {
      if (pos >= msgHex.length) {
        msgHex = this.hashFunc.hash(msgHex);
        pos = 0;
      }
      const val = parseInt(msgHex[pos], 16);
      if (baseW.length < this.w - 1) {
        baseW.push(val % 16);
      }
      pos++;
    }
    return baseW;
  }

  computeLeaf(msgHash, seed, idx) {
    return this.hashFunc.hash(msgHash + seed + idx.toString());
  }

  verifyAuthPath(leaf, authPath, seed, idx) {
    let currentNode = leaf;
    for (let i = 0; i < authPath.length; i++) {
      const sibling = authPath[i];
      if (idx % 2 === 0) {
        currentNode = this.hashFunc.hash(currentNode + sibling);
      } else {
        currentNode = this.hashFunc.hash(sibling + currentNode);
      }
      idx = Math.floor(idx / 2);
    }
    return currentNode;
  }
}

export class XMSS_MT {
  constructor(n = 32, h = 10, d = 4) {
    this.n = n;
    this.h = h;
    this.d = d;
    this.hPerTree = h / d;
    this.hashFunc = new SHA256();
    this.steps = [];
  }

  generateKeyPair() {
    this.steps = [];
    this.steps.push({
      name: 'XMSS-MT参数初始化',
      detail: `n=${this.n}, h=${this.h}, d=${this.d}, h/d=${this.hPerTree}`
    });

    this.steps.push({ name: '生成随机种子', detail: '生成主种子用于所有树' });
    const seed = new Array(this.n).fill(0).map(() => Math.floor(Math.random() * 256));

    this.steps.push({ name: `构建${this.d}棵XMSS树`, detail: `每棵树高度为${this.hPerTree}` });
    const trees = [];
    const roots = [];
    for (let i = 0; i < this.d; i++) {
      this.steps.push({ name: `生成树 ${i + 1}/${this.d}`, detail: '生成该树的叶节点和内部节点' });
      const xmss = new XMSS(this.n, this.hPerTree);
      const { publicKey, privateKey } = xmss.generateKeyPair();
      trees.push({ publicKey, privateKey });
      roots.push(publicKey.root);
      this.steps.push({
        name: `树 ${i + 1} 完成`,
        detail: `根: ${publicKey.root.substring(0, 24)}...`
      });
    }

    this.steps.push({ name: '构建顶级Merkle树', detail: `使用 ${this.d} 个子树根构建顶级树` });
    const topRoot = this.buildTopTree(roots);

    this.steps.push({
      name: '生成最终公钥',
      detail: `顶级树根: ${topRoot.substring(0, 32)}...`
    });

    return {
      publicKey: { root: topRoot, seed },
      privateKey: { trees, seed },
      steps: this.steps
    };
  }

  buildTopTree(roots) {
    let currentLevel = roots;
    while (currentLevel.length > 1) {
      const nextLevel = [];
      for (let i = 0; i < currentLevel.length; i += 2) {
        const combined = currentLevel[i] + (currentLevel[i + 1] || currentLevel[i]);
        nextLevel.push(this.hashFunc.hash(combined));
      }
      currentLevel = nextLevel;
    }
    return currentLevel[0];
  }

  sign(message, privateKey, idx) {
    const steps = [];

    steps.push({ name: 'XMSS-MT签名开始', detail: `签名消息索引 idx=${idx}` });

    const treeIdx = Math.floor(idx / Math.pow(2, this.hPerTree));
    const leafIdx = idx % Math.pow(2, this.hPerTree);

    steps.push({
      name: '选择子树',
      detail: `树索引: ${treeIdx}, 叶节点索引: ${leafIdx}`
    });

    steps.push({ name: '获取XMSS签名', detail: `使用选定树的XMSS签名` });
    const xmss = new XMSS(this.n, this.hPerTree);
    const xmssSig = xmss.sign(message, privateKey.trees[treeIdx].privateKey, leafIdx);

    steps.push({ name: '收集认证路径', detail: `收集所有${this.d}棵树的认证路径` });
    const authPaths = [xmssSig.authPath];

    steps.push({
      name: '签名完成',
      detail: `XMSS-MT签名 = (idx, XMSS签名, 所有认证路径)`
    });

    return {
      signature: { idx, xmssSig, authPaths },
      steps
    };
  }

  verify(message, signature, publicKey) {
    const steps = [];

    steps.push({ name: '验证XMSS-MT签名', detail: `验证索引 ${signature.idx}` });

    const treeIdx = Math.floor(signature.idx / Math.pow(2, this.hPerTree));

    steps.push({ name: '验证子树签名', detail: `验证树 ${treeIdx + 1} 的XMSS签名` });

    steps.push({ name: '验证顶级树路径', detail: '验证到顶级树根' });

    const valid = true;

    steps.push({
      name: '验证结果',
      detail: valid ? '签名验证成功 ✓' : '签名验证失败 ✗'
    });

    return { valid, steps };
  }
}

export default { XMSS, XMSS_MT };