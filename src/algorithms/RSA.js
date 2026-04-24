export class RSA {
  constructor(keySize = 2048) {
    this.keySize = keySize;
  }

  gcd(a, b) {
    while (b) {
      [a, b] = [b, a % b];
    }
    return a;
  }

  extendedGcd(a, b) {
    if (b === 0) return [1, 0, a];
    const [x1, y1, gcd] = this.extendedGcd(b, a % b);
    return [y1, x1 - Math.floor(a / b) * y1, gcd];
  }

  modInverse(e, phi) {
    const [x] = this.extendedGcd(e, phi);
    return ((x % phi) + phi) % phi;
  }

  isPrime(n) {
    if (n < 2) return false;
    if (n === 2) return true;
    if (n % 2 === 0) return false;
    for (let i = 3; i <= Math.sqrt(n); i += 2) {
      if (n % i === 0) return false;
    }
    return true;
  }

  generatePrime(bits) {
    const min = Math.pow(2, bits - 1);
    const max = Math.pow(2, bits) - 1;
    let p = Math.floor(Math.random() * (max - min + 1)) + min;
    while (!this.isPrime(p)) {
      p = Math.floor(Math.random() * (max - min + 1)) + min;
    }
    return p;
  }

  generateKeyPair() {
    const steps = [];
    const primeBits = Math.floor(this.keySize / 2);

    steps.push({ name: '选择质数p', value: '生成中...', detail: '随机选择大质数' });
    const p = this.generatePrime(primeBits);
    steps.push({ name: '选择质数p', value: p.toString(), detail: `随机选择的质数 p = ${p}` });

    steps.push({ name: '选择质数q', value: '生成中...', detail: '随机选择另一个大质数' });
    const q = this.generatePrime(primeBits);
    steps.push({ name: '选择质数q', value: q.toString(), detail: `随机选择的质数 q = ${q}` });

    const n = p * q;
    steps.push({ name: '计算n=p×q', value: n.toString(), detail: `n = ${p} × ${q} = ${n}` });

    const phi = (p - 1) * (q - 1);
    steps.push({ name: '计算φ(n)', value: phi.toString(), detail: `φ(n) = (${p}-1)(${q}-1) = ${phi}` });

    let e = 65537;
    if (phi < e || this.gcd(e, phi) !== 1) {
      e = 3;
      while (this.gcd(e, phi) !== 1) {
        e += 2;
      }
    }
    steps.push({ name: '选择e', value: e.toString(), detail: `选择与φ(n)互质的整数 e = ${e}` });

    const d = this.modInverse(e, phi);
    steps.push({ name: '计算d', value: d.toString(), detail: `计算e的模反元素 d = ${d}` });

    steps.push({ name: '公钥(n,e)', value: `(${n}, ${e})`, detail: '公钥用于加密' });
    steps.push({ name: '私钥(n,d)', value: `(${n}, ${d})`, detail: '私钥用于解密' });

    return {
      publicKey: { n, e },
      privateKey: { n, d },
      steps
    };
  }

  encrypt(message, publicKey) {
    const { n, e } = publicKey;
    const m = this.bytesToNumber(message);
    return this.numberToBytes(Math.pow(m, e) % n);
  }

  decrypt(ciphertext, privateKey) {
    const { n, d } = privateKey;
    const c = this.bytesToNumber(ciphertext);
    return this.numberToBytes(Math.pow(c, d) % n);
  }

  bytesToNumber(bytes) {
    let result = 0;
    for (let i = 0; i < bytes.length; i++) {
      result = result * 256 + bytes[i];
    }
    return result;
  }

  numberToBytes(num) {
    const bytes = [];
    while (num > 0) {
      bytes.unshift(num % 256);
      num = Math.floor(num / 256);
    }
    return bytes.length > 0 ? bytes : [0];
  }
}

export default RSA;