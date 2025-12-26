import bcrypt from 'bcryptjs';

export const hash_password = async (raw: string) => bcrypt.hash(raw, 10);

export const verify_password = (raw: string, hashed: string) =>
  bcrypt.compare(raw, hashed);

