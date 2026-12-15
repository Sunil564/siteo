// Make a new SITEO admin password.
//   node scripts/admin-password.mjs            -> random password
//   node scripts/admin-password.mjs "my pass"  -> hash a password you chose
// Prints the password (keep it safe) and the ADMIN_PASSWORD_HASH value to put in
// Vercel -> siteo -> Settings -> Environment Variables (Production), then redeploy.
import { randomBytes, scryptSync } from "crypto";

export function makeHash(password) {
  const salt = randomBytes(16).toString("hex");
  return `scrypt$${salt}$${scryptSync(password, salt, 32).toString("hex")}`;
}

if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, "/").replace(/^\//, "")}` || process.argv[1]?.endsWith("admin-password.mjs")) {
  const password = process.argv[2] || randomBytes(15).toString("base64url");
  if (password.length < 10) throw new Error("Use at least 10 characters.");
  console.log(`Password:            ${password}`);
  console.log(`ADMIN_PASSWORD_HASH: ${makeHash(password)}`);
}
