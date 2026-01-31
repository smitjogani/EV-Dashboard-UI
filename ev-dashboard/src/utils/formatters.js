/**
 * Formats a number with locale-specific thousand separators
 * @param {number} value - The number to format
 * @returns {string} Formatted number string
 */
export const formatNumber = (value) => {
    return value?.toLocaleString() || '0';
};

/**
 * Calculates percentage
 * @param {number} part - The part value
 * @param {number} total - The total value
 * @param {number} decimals - Number of decimal places (default: 1)
 * @returns {string} Formatted percentage string
 */
export const calculatePercentage = (part, total, decimals = 1) => {
    if (!total || total === 0) return '0%';
    return `${((part / total) * 100).toFixed(decimals)}%`;
};

/**
 * Safely converts value to string for filtering/searching
 * @param {any} value - Value to convert
 * @returns {string} String representation
 */
export const safeString = (value) => {
    return String(value || '');
};
