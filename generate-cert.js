import forge from 'node-forge';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// 获取当前文件路径 (适用于 ES Module)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 定义证书和私钥的输出路径
const certDir = path.join(__dirname, '../certs');
const keyPath = path.join(certDir, 'key.pem');
const certPath = path.join(certDir, 'cert.pem');

// 创建证书目录（如果不存在）
if (!fs.existsSync(certDir)) {
  fs.mkdirSync(certDir, { recursive: true });
}

console.log('正在生成 RSA 密钥对...');
// 1. 生成一个 2048 位的 RSA 密钥对
const keys = forge.pki.rsa.generateKeyPair(2048);

console.log('正在创建自签名证书...');
// 2. 创建一个证书对象
const cert = forge.pki.createCertificate();

// 3. 设置证书的公钥
cert.publicKey = keys.publicKey;

// 4. 设置证书的主题信息 (Distinguished Name)
cert.setSubject([
  { name: 'commonName', value: 'localhost' }, // 证书颁发给 localhost
  { name: 'countryName', value: 'CN' },
  { name: 'stateOrProvinceName', value: 'Beijing' },
  { name: 'localityName', value: 'Beijing' },
  { name: 'organizationName', value: 'Development' },
]);

// 5. 设置证书的颁发者信息（对于自签名证书，颁发者和主题相同）
cert.setIssuer(cert.subject.attributes);

// 6. 设置证书的有效期（从现在开始，持续 365 天）
const now = new Date();
const oneYearLater = new Date();
oneYearLater.setFullYear(now.getFullYear() + 1);
cert.validity.notBefore = now;
cert.validity.notAfter = oneYearLater;

// 7. 用私钥为证书签名
cert.sign(keys.privateKey, forge.md.sha256.create());

console.log('正在将证书和私钥保存到文件...');
// 8. 将私钥和证书转换为 PEM 格式并保存到文件
const privateKeyPem = forge.pki.privateKeyToPem(keys.privateKey);
const certificatePem = forge.pki.certificateToPem(cert);

fs.writeFileSync(keyPath, privateKeyPem);
fs.writeFileSync(certPath, certificatePem);

console.log('✅ 证书生成完成！');
console.log(`私钥: ${keyPath}`);
console.log(`证书: ${certPath}`);