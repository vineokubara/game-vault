/**
 * Choose readable text for a six-digit hex background color.
 */
export function getContrastTextColor(
    backgroundColor: string | null,
): '#171717' | '#ffffff' {
    const hex = backgroundColor?.replace('#', '');

    if (!hex || !/^[0-9a-fA-F]{6}$/.test(hex)) {
        return '#171717';
    }

    const red = Number.parseInt(hex.slice(0, 2), 16);
    const green = Number.parseInt(hex.slice(2, 4), 16);
    const blue = Number.parseInt(hex.slice(4, 6), 16);
    const brightness = (red * 299 + green * 587 + blue * 114) / 1000;

    return brightness > 155 ? '#171717' : '#ffffff';
}
