import { createCipheriv, createDecipheriv, randomBytes } from 'crypto';

// secret key, read from the terminal
const key = () => Buffer.from(process.env.SECRET_KEY!, 'hex');

export function encrypt(text: string) {
  const iv = randomBytes(12); // makes each result different
  const c = createCipheriv('aes-256-gcm', key(), iv);
  const data = Buffer.concat([c.update(text, 'utf8'), c.final()]);
  return [iv, c.getAuthTag(), data].map(b => b.toString('hex')).join(':');
}


export function decrypt(value: string) {
  const [iv, tag, data] = value.split(':').map(h => Buffer.from(h, 'hex'));
  const d = createDecipheriv('aes-256-gcm', key(), iv);
  d.setAuthTag(tag);
  return Buffer.concat([d.update(data), d.final()]).toString('utf8');
}