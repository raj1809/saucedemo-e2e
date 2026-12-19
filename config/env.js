import dotenv from 'dotenv';
dotenv.config();

const required = ['BASE_URL', 'STANDARD_USER', 'STANDARD_PASSWORD', 'LOCKED_USER'];
const missing = required.filter((key) => !process.env[key]);
if (missing.length) {
  throw new Error(`Missing in .env: ${missing.join(', ')}`);
}

export const env = {
  baseURL: process.env.BASE_URL,
  users: {
    standard: {
      username: process.env.STANDARD_USER,
      password: process.env.STANDARD_PASSWORD,
    },
    locked: {
      username: process.env.LOCKED_USER,
    },
  },
};