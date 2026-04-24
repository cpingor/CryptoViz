export class SHA256 {
  constructor() {
    this.K = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
    ];
    this.h = [
      0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
      0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19
    ];
  }

  hash(message) {
    const steps = [];
    const msgBytes = this.stringToBytes(message);
    const paddedMsg = this.padMessage(msgBytes);

    steps.push({ name: '消息预处理', detail: `原始消息长度: ${msgBytes.length} 字节` });
    steps.push({ name: '消息填充', detail: `填充后长度: ${paddedMsg.length} 字节 (512位块)` });

    const blocks = this.splitIntoBlocks(paddedMsg, 64);

    steps.push({ name: '初始化哈希值', detail: `H[0-7] = ${this.h.map(v => v.toString(16)).join(', ')}` });

    for (let i = 0; i < blocks.length; i++) {
      steps.push({ name: `处理块 ${i + 1}/${blocks.length}`, detail: '创建消息schedule数组' });
      const w = this.createMessageSchedule(blocks[i]);

      steps.push({ name: `块 ${i + 1} - 64轮压缩`, detail: '更新工作变量 a-h' });
      this.compress(w);

      steps.push({
        name: `块 ${i + 1} 完成`,
        detail: `当前哈希: ${this.h.map(v => v.toString(16).padStart(8, '0')).join(' ')}`
      });
    }

    const result = this.bytesToHex(this.h.map(v => this.wordToBytes(v)).flat());

    steps.push({ name: '最终哈希输出', detail: `Hash = ${result}` });

    return { hash: result, steps };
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

  createMessageSchedule(block) {
    const w = new Array(64).fill(0);
    for (let i = 0; i < 16; i++) {
      w[i] = (block[i * 4] << 24) | (block[i * 4 + 1] << 16) | (block[i * 4 + 2] << 8) | block[i * 4 + 3];
    }
    for (let i = 16; i < 64; i++) {
      const s0 = this.rotr(w[i - 15], 7) ^ this.rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = this.rotr(w[i - 2], 17) ^ this.rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    return w;
  }

  rotr(x, n) {
    return ((x >>> n) | (x << (32 - n))) >>> 0;
  }

  compress(w) {
    let [a, b, c, d, e, f, g, h] = this.h;

    for (let i = 0; i < 64; i++) {
      const S1 = this.rotr(e, 6) ^ this.rotr(e, 11) ^ this.rotr(e, 25);
      const ch = (e & f) ^ ((~e) & g);
      const temp1 = (h + S1 + ch + this.K[i] + w[i]) >>> 0;
      const S0 = this.rotr(a, 2) ^ this.rotr(a, 13) ^ this.rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    this.h[0] = (this.h[0] + a) >>> 0;
    this.h[1] = (this.h[1] + b) >>> 0;
    this.h[2] = (this.h[2] + c) >>> 0;
    this.h[3] = (this.h[3] + d) >>> 0;
    this.h[4] = (this.h[4] + e) >>> 0;
    this.h[5] = (this.h[5] + f) >>> 0;
    this.h[6] = (this.h[6] + g) >>> 0;
    this.h[7] = (this.h[7] + h) >>> 0;
  }

  wordToBytes(word) {
    return [(word >> 24) & 0xFF, (word >> 16) & 0xFF, (word >> 8) & 0xFF, word & 0xFF];
  }

  bytesToHex(bytes) {
    return bytes.map(b => b.toString(16).padStart(2, '0')).join('');
  }
}

export class SHA3 {
  constructor(bits = 256) {
    this.b = 1600;
    this.w = 64;
    this.nr = 24;
    this.capacity = bits * 2;
    this.rate = this.b - this.capacity;
    this.outputLen = bits / 8;
    this.state = new Array(25).fill(0);
  }

  hash(message) {
    const steps = [];
    const msgBytes = this.stringToBytes(message);

    steps.push({ name: '初始化状态', detail: `rate = ${this.rate} 位, capacity = ${this.capacity} 位` });
    steps.push({ name: '输入吸收', detail: `吸收 ${msgBytes.length} 字节消息` });

    const rateBytes = this.rate / 8;
    const blocks = this.splitIntoBlocks(msgBytes, rateBytes);

    for (let i = 0; i < blocks.length; i++) {
      steps.push({ name: `吸收块 ${i + 1}`, detail: `XOR到状态数组` });
      for (let j = 0; j < blocks[i].length; j++) {
        this.state[j] ^= blocks[i][j];
      }
      steps.push({ name: 'Keccak-f轮函数', detail: '执行24轮置换' });
      this.keccakP();
    }

    steps.push({ name: '挤出输出', detail: `提取 ${this.outputLen} 字节哈希值` });
    const result = this.squeeze();

    steps.push({ name: '最终哈希', detail: `SHA3-${this.capacity / 2} = ${this.bytesToHex(result)}` });

    return { hash: this.bytesToHex(result), steps };
  }

  keccakP() {
    const LFSR = [1, 0, 1, 1, 1, 0, 1, 0];
    for (let round = 0; round < this.nr; round++) {
      this.theta();
      this.rhoPi();
      this.chi();
      this.iota(round);
    }
  }

  theta() {
    const C = new Array(5).fill(0);
    for (let x = 0; x < 5; x++) {
      for (let y = 0; y < 5; y++) {
        C[x] ^= this.state[x + 5 * y];
      }
    }
    const D = new Array(5);
    for (let x = 0; x < 5; x++) {
      D[x] = C[(x + 4) % 5] ^ this.rotr(C[(x + 1) % 5], 1);
    }
    for (let x = 0; x < 5; x++) {
      for (let y = 0; y < 5; y++) {
        this.state[x + 5 * y] ^= D[x];
      }
    }
  }

  rhoPi() {
    const newState = new Array(25).fill(0);
    for (let y = 0; y < 5; y++) {
      for (let x = 0; x < 5; x++) {
        const newX = y;
        const newY = (2 * x + 3 * y) % 5;
        newState[newX + 5 * newY] = this.rotr(this.state[x + 5 * y], (x + 1) * (y + 1) % 64);
      }
    }
    this.state = newState;
  }

  chi() {
    const newState = new Array(25);
    for (let y = 0; y < 5; y++) {
      for (let x = 0; x < 5; x++) {
        newState[x + 5 * y] = this.state[x + 5 * y] ^ ((~this.state[((x + 1) % 5) + 5 * y]) & this.state[((x + 2) % 5) + 5 * y]);
      }
    }
    this.state = newState;
  }

  iota(round) {
    const RC = [0x0000000000000001, 0x0000000000008082, 0x800000000000808a, 0x8000000080008000,
      0x000000000000808b, 0x0000000080000001, 0x8000000080008081, 0x8000000000008009,
      0x000000000000008a, 0x0000000000000088, 0x0000000080008009, 0x000000008000000a,
      0x000000008000808b, 0x800000000000008b, 0x8000000000008089, 0x8000000000008003,
      0x8000000000008002, 0x8000000000000080, 0x000000000000800a, 0x800000008000000a,
      0x8000000080008081, 0x8000000000008080, 0x0000000080000001, 0x8000000080008008];
    this.state[0] ^= RC[round];
  }

  rotl(x, n) {
    return ((x << n) | (x >>> (64 - n)));
  }

  rotr(x, n) {
    return ((x >>> n) | (x << (64 - n)));
  }

  squeeze() {
    const output = [];
    const rateBytes = this.rate / 8;
    for (let i = 0; i < this.outputLen; i++) {
      output.push(this.state[i % rateBytes]);
    }
    return output;
  }

  stringToBytes(str) {
    const bytes = [];
    for (let i = 0; i < str.length; i++) {
      bytes.push(str.charCodeAt(i) & 0xFF);
    }
    return bytes;
  }

  splitIntoBlocks(msg, blockSize) {
    const blocks = [];
    for (let i = 0; i < msg.length; i += blockSize) {
      const block = new Array(blockSize).fill(0);
      for (let j = 0; j < blockSize && i + j < msg.length; j++) {
        block[j] = msg[i + j];
      }
      blocks.push(block);
    }
    return blocks;
  }

  bytesToHex(bytes) {
    return bytes.map(b => b.toString(16).padStart(2, '0')).join('');
  }
}

export class SM3 {
  constructor() {
    this.IV = [
      0x7380166f, 0x4914b2b9, 0x172442d7, 0xda8a0600,
      0xa96f30bc, 0x163138aa, 0xe38dee4d, 0xb0fb0e4e
    ];
    this.T = [];
    for (let i = 0; i < 64; i++) {
      this.T[i] = i < 16 ? 0x79cc4519 : 0x7a879d8a;
    }
  }

  hash(message) {
    const steps = [];
    const msgBytes = this.stringToBytes(message);
    const paddedMsg = this.padMessage(msgBytes);

    steps.push({ name: '初始化', detail: `IV = ${this.IV.map(v => v.toString(16)).join(', ')}` });
    steps.push({ name: '消息填充', detail: `填充后长度: ${paddedMsg.length} 字节` });

    const blocks = this.splitIntoBlocks(paddedMsg, 64);
    let V = [...this.IV];

    for (let i = 0; i < blocks.length; i++) {
      steps.push({ name: `扩展块 ${i + 1}`, detail: '生成132个字W' });
      const W = this.expandMessage(blocks[i]);

      steps.push({ name: `压缩函数 ${i + 1}`, detail: '更新链接变量' });
      V = this.compress(V, W, blocks[i]);
    }

    const result = V.map(v => this.wordToHex(v)).join('');

    steps.push({ name: '输出结果', detail: `SM3 = ${result}` });

    return { hash: result, steps };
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

  expandMessage(block) {
    const W = new Array(68).fill(0);
    for (let i = 0; i < 16; i++) {
      W[i] = (block[i * 4] << 24) | (block[i * 4 + 1] << 16) | (block[i * 4 + 2] << 8) | block[i * 4 + 3];
    }
    for (let i = 16; i < 68; i++) {
      const x = W[i - 16] ^ W[i - 9] ^ this.rotr(W[i - 3], 15);
      const t = this.P1(x);
      const y = this.rotr(W[i - 13], 7) ^ W[i - 6];
      W[i] = t ^ y;
    }
    return W;
  }

  P1(x) {
    return x ^ this.rotr(x, 15) ^ this.rotr(x, 23);
  }

  P0(x) {
    return x ^ this.rotr(x, 9) ^ this.rotr(x, 17);
  }

  compress(V, W, block) {
    const W1 = new Array(64);
    for (let i = 0; i < 64; i++) {
      W1[i] = W[i] ^ W[i + 4];
    }

    let [A, B, C, D, E, F, G, H] = V;

    for (let i = 0; i < 64; i++) {
      const SS1 = this.rotr((this.rotr(A, 12) + E + this.rotr(this.T[i], i)) >>> 0, 7);
      const SS2 = SS1 ^ this.rotr(A, 12);
      const TT1 = (this.FF(A, B, C, i) + D + SS2 + W1[i]) >>> 0;
      const TT2 = (this.GG(E, F, G, i) + H + SS1 + W[i]) >>> 0;
      D = C;
      C = this.rotr(B, 9);
      B = A;
      A = TT1;
      H = G;
      G = this.rotr(F, 19);
      F = E;
      E = this.P0(TT2);
    }

    return [V[0] ^ A, V[1] ^ B, V[2] ^ C, V[3] ^ D, V[4] ^ E, V[5] ^ F, V[6] ^ G, V[7] ^ H];
  }

  FF(x, y, z, i) {
    return i < 16 ? x ^ y ^ z : (x & y) | (x & z) | (y & z);
  }

  GG(x, y, z, i) {
    return i < 16 ? x ^ y ^ z : (x & y) | (~x & z);
  }

  rotr(x, n) {
    return ((x >>> n) | (x << (32 - n))) >>> 0;
  }

  wordToHex(word) {
    return word.toString(16).padStart(8, '0');
  }
}

export class MD5 {
  constructor() {
    this.A = 0x67452301;
    this.B = 0xefcdab89;
    this.C = 0x98badcfe;
    this.D = 0x10325476;
    this.K = [];
    for (let i = 0; i < 64; i++) {
      this.K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 0x100000000);
    }
    this.s = [
      7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
      5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
      4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
      6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21
    ];
  }

  hash(message) {
    const steps = [];
    const msgBytes = this.stringToBytes(message);
    const paddedMsg = this.padMessage(msgBytes);

    steps.push({ name: '初始化', detail: `A=${this.A.toString(16)}, B=${this.B.toString(16)}, C=${this.C.toString(16)}, D=${this.D.toString(16)}` });
    steps.push({ name: '消息填充', detail: `填充后长度: ${paddedMsg.length} 字节` });

    const blocks = this.splitIntoBlocks(paddedMsg, 64);
    let A = this.A, B = this.B, C = this.C, D = this.D;

    for (let i = 0; i < blocks.length; i++) {
      steps.push({ name: `处理块 ${i + 1}/${blocks.length}`, detail: '读取16个32位字' });
      const M = this.readWords(blocks[i]);

      steps.push({ name: `块 ${i + 1} - 64轮循环`, detail: '执行4轮，每轮16步' });
      const [newA, newB, newC, newD] = this.processBlock(A, B, C, D, M);

      A = (A + newA) >>> 0;
      B = (B + newB) >>> 0;
      C = (C + newC) >>> 0;
      D = (D + newD) >>> 0;

      steps.push({
        name: `块 ${i + 1} 完成`,
        detail: `ABCD = ${A.toString(16)} ${B.toString(16)} ${C.toString(16)} ${D.toString(16)}`
      });
    }

    const result = this.bytesToHex([...this.toLittleEndian(A), ...this.toLittleEndian(B), ...this.toLittleEndian(C), ...this.toLittleEndian(D)]);

    steps.push({ name: '输出结果', detail: `MD5 = ${result}` });

    return { hash: result, steps };
  }

  processBlock(A, B, C, D, M) {
    for (let i = 0; i < 64; i++) {
      let F, g;

      if (i < 16) {
        F = (B & C) | ((~B) & D);
        g = i;
      } else if (i < 32) {
        F = (D & B) | ((~D) & C);
        g = (5 * i + 1) % 16;
      } else if (i < 48) {
        F = B ^ C ^ D;
        g = (3 * i + 5) % 16;
      } else {
        F = C ^ (B | (~D));
        g = (7 * i) % 16;
      }

      F = (F + A + this.K[i] + M[g]) >>> 0;
      A = D;
      D = C;
      C = B;
      B = (B + this.rotl(F, this.s[i])) >>> 0;
    }

    return [A, B, C, D];
  }

  rotl(x, n) {
    return ((x << n) | (x >>> (32 - n))) >>> 0;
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
    for (let i = 0; i < 8; i++) {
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

  readWords(block) {
    const words = [];
    for (let i = 0; i < 16; i++) {
      words[i] = block[i * 4] | (block[i * 4 + 1] << 8) | (block[i * 4 + 2] << 16) | (block[i * 4 + 3] << 24);
    }
    return words;
  }

  toLittleEndian(word) {
    return [(word) & 0xFF, (word >> 8) & 0xFF, (word >> 16) & 0xFF, (word >> 24) & 0xFF];
  }

  bytesToHex(bytes) {
    return bytes.map(b => b.toString(16).padStart(2, '0')).join('');
  }
}

export class SHA1 {
  constructor() {
    this.H0 = 0x67452301;
    this.H1 = 0xefcdab89;
    this.H2 = 0x98badcfe;
    this.H3 = 0x10325476;
    this.H4 = 0xc3d2e1f0;
  }

  hash(message) {
    const steps = [];
    const msgBytes = this.stringToBytes(message);
    const paddedMsg = this.padMessage(msgBytes);

    steps.push({ name: '初始化', detail: `H = [${this.H0.toString(16)}, ${this.H1.toString(16)}, ${this.H2.toString(16)}, ${this.H3.toString(16)}, ${this.H4.toString(16)}]` });
    steps.push({ name: '消息填充', detail: `填充后长度: ${paddedMsg.length} 字节` });

    const blocks = this.splitIntoBlocks(paddedMsg, 64);
    let H = [this.H0, this.H1, this.H2, this.H3, this.H4];

    for (let i = 0; i < blocks.length; i++) {
      steps.push({ name: `扩展块 ${i + 1}`, detail: '从16个字扩展到80个字' });
      const W = this.expandBlock(blocks[i]);

      steps.push({ name: `80轮压缩 ${i + 1}`, detail: '更新5个链接变量' });
      H = this.compress(H, W);
    }

    const result = H.map(v => v.toString(16).padStart(8, '0')).join('');

    steps.push({ name: '输出结果', detail: `SHA1 = ${result}` });

    return { hash: result, steps };
  }

  expandBlock(block) {
    const W = [];
    for (let i = 0; i < 16; i++) {
      W[i] = (block[i * 4] << 24) | (block[i * 4 + 1] << 16) | (block[i * 4 + 2] << 8) | block[i * 4 + 3];
    }
    for (let i = 16; i < 80; i++) {
      W[i] = this.rotl(W[i - 3] ^ W[i - 8] ^ W[i - 14] ^ W[i - 16], 1);
    }
    return W;
  }

  compress(H, W) {
    let [a, b, c, d, e] = H;

    for (let i = 0; i < 80; i++) {
      let f, k;
      if (i < 20) {
        f = (b & c) | ((~b) & d);
        k = 0x5a827999;
      } else if (i < 40) {
        f = b ^ c ^ d;
        k = 0x6ed9eba1;
      } else if (i < 60) {
        f = (b & c) | (b & d) | (c & d);
        k = 0x8f1bbcdc;
      } else {
        f = b ^ c ^ d;
        k = 0xca62c1d6;
      }

      const temp = (this.rotl(a, 5) + f + e + k + W[i]) >>> 0;
      e = d;
      d = c;
      c = this.rotl(b, 30);
      b = a;
      a = temp;
    }

    return [(H[0] + a) >>> 0, (H[1] + b) >>> 0, (H[2] + c) >>> 0, (H[3] + d) >>> 0, (H[4] + e) >>> 0];
  }

  rotl(x, n) {
    return ((x << n) | (x >>> (32 - n))) >>> 0;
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
}

export default { SHA256, SHA3, SM3, MD5, SHA1 };