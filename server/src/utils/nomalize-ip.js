/**
 * IPv4/IPv6 혼합 주소를 정규화하는 함수
 * @param {string} ip
 */
export const normalizeIp = (ip) => {
  if (!ip) return "unknown";

  // IPv6 localhost → IPv4
  if (ip === "::1" || ip === "0:0:0:0:0:0:0:1") return "127.0.0.1";

  // ::ffff:127.0.0.1 → 127.0.0.1
  if (ip.startsWith("::ffff:")) return ip.replace("::ffff:", "");

  return ip;
}
