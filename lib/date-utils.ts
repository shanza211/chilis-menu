/**
 * Date utility functions for dynamic SEO metadata
 * Auto-updates month/year in titles and descriptions
 */

/**
 * Get current month name
 * @returns Current month (e.g., "December")
 */
export function getCurrentMonth(): string {
    const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    return months[new Date().getMonth()];
}

/**
 * Get current year for SEO
 * @returns Current year (e.g., 2025)
 */
export function getSEOYear(): number {
    return new Date().getFullYear();
}

/**
 * Get formatted month and year
 * @returns "Month Year" format (e.g., "December 2025")
 */
export function getMonthYear(): string {
    return `${getCurrentMonth()} ${getSEOYear()}`;
}

/**
 * Get formatted date for last updated
 * @returns Formatted date string (e.g., "December 23, 2025")
 */
export function getFormattedDate(): string {
    const date = new Date();
    return date.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    });
}

/**
 * Get short month year format
 * @returns "Mon YYYY" format (e.g., "Dec 2025")
 */
export function getShortMonthYear(): string {
    const date = new Date();
    const shortMonth = date.toLocaleDateString('en-US', { month: 'short' });
    return `${shortMonth} ${getSEOYear()}`;
}

/**
 * Check if date is in current year
 * @param dateString - Date string to check
 * @returns boolean
 */
export function isCurrentYear(dateString: string): boolean {
    const date = new Date(dateString);
    return date.getFullYear() === getSEOYear();
}

/**
 * Get quarter of the year
 * @returns Q1, Q2, Q3, or Q4
 */
export function getCurrentQuarter(): string {
    const month = new Date().getMonth();
    const quarter = Math.floor(month / 3) + 1;
    return `Q${quarter}`;
}

/**
 * Get season based on current month
 * @returns Spring, Summer, Fall, or Winter
 */
export function getCurrentSeason(): string {
    const month = new Date().getMonth();
    if (month >= 2 && month <= 4) return 'Spring';
    if (month >= 5 && month <= 7) return 'Summer';
    if (month >= 8 && month <= 10) return 'Fall';
    return 'Winter';
}
