import {redirect} from "next/navigation";
import crypto from "crypto"

/**
 * Redirects to a specified path with an encoded message as a query parameter.
 * @param {('error' | 'success')} type - The type of message, either 'error' or 'success'.
 * @param {string} path - The path to redirect to.
 * @param {string} message - The message to be encoded and added as a query parameter.
 * @returns {never} This function doesn't return as it triggers a redirect.
 */
export function encodedRedirect(
  type: "error" | "success",
  path: string,
  message: string,
) {
  return redirect(`${path}?${type}=${encodeURIComponent(message)}`);
}

const getSecrete = (matchId: string) =>  {
    return matchId.split("-").slice(1, 4).join("");
}

export function encryptText(text: string, matchId : string) {
    const secret = crypto.createHash("sha256").update(getSecrete(matchId)).digest();
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv("aes-256-cbc", secret, iv);
    let encrypted = cipher.update(text, "utf8", "hex");
    encrypted += cipher.final("hex");
    return iv.toString("hex") + encrypted;
}

export function decryptText(encryptedText: string, matchId : string) {
    const secret = crypto.createHash("sha256").update(getSecrete(matchId)).digest();
    const iv = Buffer.from(encryptedText.slice(0, 32), "hex");
    const encrypted = encryptedText.slice(32);
    const decipher = crypto.createDecipheriv("aes-256-cbc", secret, iv);
    let decrypted = decipher.update(encrypted, "hex", "utf8");
    decrypted += decipher.final("utf8");
    return decrypted;
}

export const formatTime = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  }).toLowerCase();
};
