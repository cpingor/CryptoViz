export class AES {
  constructor(keySize = 128) {
    this.keySize = keySize;
    this.numRounds = keySize === 128 ? 10 : keySize === 192 ? 12 : 14;
    this.blockSize = 16;
  }

  getSBox() {
    return [
      0x63, 0x7c, 0x77, 0x7b, 0xf2, 0x6b, 0x6f, 0xc5, 0x30, 0x01, 0x67, 0x2b, 0xfe, 0xd7, 0xab, 0x76,
      0xca, 0x82, 0xc9, 0x7d, 0xfa, 0x59, 0x47, 0xf0, 0xad, 0xd4, 0xa2, 0xaf, 0x9c, 0xa4, 0x72, 0xc0,
      0xb7, 0xfd, 0x93, 0x26, 0x36, 0x3f, 0xf7, 0xcc, 0x34, 0xa5, 0xe5, 0xf1, 0x71, 0xd8, 0x31, 0x15,
      0x04, 0xc7, 0x23, 0xc3, 0x18, 0x96, 0x05, 0x9a, 0x07, 0x12, 0x80, 0xe2, 0xeb, 0x27, 0xb2, 0x75
    ];
  }

  keyExpansion(key) {
    const rounds = this.numRounds + 1;
    const w = new Array(rounds * 4);
    for (let i = 0; i < 4; i++) {
      w[i] = key.slice(i * 4, (i + 1) * 4);
    }
    for (let i = 4; i < rounds * 4; i++) {
      let temp = w[i - 1];
      if (i % 4 === 0) {
        temp = this.subWord(this.rotWord(temp));
      }
      w[i] = this.xorWords(w[i - 4], this.xorWords(temp, this.rcon(i / 4)));
    }
    return w;
  }

  rotWord(word) {
    return [word[1], word[2], word[3], word[0]];
  }

  subWord(word) {
    const sbox = this.getSBox();
    return word.map(b => sbox[b]);
  }

  xorWords(a, b) {
    return a.map((byte, i) => byte ^ b[i]);
  }

  rcon(i) {
    const rcon = [0x01, 0x02, 0x04, 0x08, 0x10, 0x20, 0x40, 0x80, 0x1b, 0x36];
    return [rcon[i - 1] || 0, 0, 0, 0];
  }

  subBytes(state) {
    const sbox = this.getSBox();
    return state.map(row => row.map(byte => sbox[byte]));
  }

  shiftRows(state) {
    return [
      [state[0][0], state[0][1], state[0][2], state[0][3]],
      [state[1][1], state[1][2], state[1][3], state[1][0]],
      [state[2][2], state[2][3], state[2][0], state[2][1]],
      [state[3][3], state[3][0], state[3][1], state[3][2]]
    ];
  }

  mixColumns(state) {
    const result = [[], [], [], []];
    for (let c = 0; c < 4; c++) {
      result[0][c] = this.gmul(2, state[0][c]) ^ this.gmul(3, state[1][c]) ^ state[2][c] ^ state[3][c];
      result[1][c] = state[0][c] ^ this.gmul(2, state[1][c]) ^ this.gmul(3, state[2][c]) ^ state[3][c];
      result[2][c] = state[0][c] ^ state[1][c] ^ this.gmul(2, state[2][c]) ^ this.gmul(3, state[3][c]);
      result[3][c] = this.gmul(3, state[0][c]) ^ state[1][c] ^ state[2][c] ^ this.gmul(2, state[3][c]);
    }
    return result;
  }

  gmul(a, b) {
    let p = 0;
    for (let i = 0; i < 8; i++) {
      if (b & 1) p ^= a;
      const hiBitSet = a & 0x80;
      a = (a << 1) ^ (hiBitSet ? 0x1b : 0);
      b >>= 1;
    }
    return p & 0xff;
  }

  addRoundKey(state, roundKey) {
    return state.map((row, i) => row.map((byte, j) => byte ^ roundKey[i * 4 + j]));
  }

  encrypt(plaintext, key) {
    const steps = [];
    const w = this.keyExpansion(key);
    let state = this.bytesToState(plaintext);

    steps.push({ name: '初始轮密钥加', state: this.stateToBytes(state) });
    state = this.addRoundKey(state, w.slice(0, 4).flat());

    for (let round = 1; round < this.numRounds; round++) {
      steps.push({ name: '字节替换', state: this.subBytes(state) });
      state = this.subBytes(state);

      steps.push({ name: '行移位', state: this.shiftRows(state) });
      state = this.shiftRows(state);

      steps.push({ name: '列混淆', state: this.mixColumns(state) });
      state = this.mixColumns(state);

      const roundKey = w.slice(round * 4, (round + 1) * 4).flat();
      steps.push({ name: '轮密钥加', state: this.addRoundKey(state, roundKey) });
      state = this.addRoundKey(state, roundKey);
    }

    steps.push({ name: '最终轮', state: this.stateToBytes(state) });
    state = this.subBytes(state);
    state = this.shiftRows(state);
    state = this.addRoundKey(state, w.slice(this.numRounds * 4).flat());

    return { ciphertext: this.stateToBytes(state), steps };
  }

  bytesToState(bytes) {
    const state = [[], [], [], []];
    for (let i = 0; i < 16; i++) {
      state[i % 4].push(bytes[i]);
    }
    return state;
  }

  stateToBytes(state) {
    const bytes = [];
    for (let i = 0; i < 16; i++) {
      bytes.push(state[i % 4][Math.floor(i / 4)]);
    }
    return bytes;
  }
}

export default AES;