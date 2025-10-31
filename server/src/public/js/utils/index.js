import { format, parseISO } from "https://esm.sh/date-fns";

/**
 * HTML 템플릿 유틸리티
 * @param {TemplateStringsArray} strings
 * @param  {...any} values
 * @returns {string}
 */
export const html = (strings, ...values) =>
  strings.map((s, i) => s + (values[i] ?? "")).join("");

/**
 * 날짜 포맷터
 * @param {string} isoString
 * @param {string} toFormat
 */
export const formatDate = (isoString, toFormat) => {
  if (!isoString) return "-";
  try {
    return format(parseISO(isoString), toFormat);
  } catch {
    return isoString;
  }
};
