import { scrypt, randomBytes, timingSafeEqual } from "crypto";
import { promisify } from "util";

const scryptAsync = promisify(scrypt);
const PREFIX = "scrypt";

// 저장 형식: scrypt$salt$hash (104자)
export const hashPassword = async (password) => {
    const salt = randomBytes(16).toString("hex");
    const hash = await scryptAsync(password, salt, 32);
    return `${PREFIX}$${salt}$${hash.toString("hex")}`;
};

export const isHashed = (stored) => stored.startsWith(`${PREFIX}$`);

export const verifyPassword = async (password, stored) => {
    // 아직 전환되지 않은 기존 계정은 평문으로 비교
    if (!isHashed(stored)) return password === stored;
    const [, salt, hash] = stored.split("$");
    return timingSafeEqual(await scryptAsync(password, salt, 32), Buffer.from(hash, "hex"));
};
