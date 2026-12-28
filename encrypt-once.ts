import 'dotenv/config';
import { encrypt } from './crypto';

console.log(encrypt(process.env.PLAIN_PASSWORD!));