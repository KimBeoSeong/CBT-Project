import { format, parseISO } from "https://esm.sh/date-fns";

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
