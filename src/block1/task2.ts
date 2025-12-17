type RGBColor = [number, number, number];

enum ColorName {
    Red = 'RED',
    Green = 'GREEN',
    Blue = 'BLUE',
    White = 'WHITE',
    Black = 'BLACK'
}

function rgbToHex(r: number, g: number, b: number): string {
    const toHex = (n: number): string => {
        const hex = Math.min(255, Math.max(0, n)).toString(16);
        return hex.length === 1 ? '0' + hex : hex;
    };
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

function getColorInfo(colorName: ColorName): { rgb: RGBColor; hex: string } {
    const colorMap: Record<ColorName, RGBColor> = {
        [ColorName.Red]: [255, 0, 0],
        [ColorName.Green]: [0, 255, 0],
        [ColorName.Blue]: [0, 0, 255],
        [ColorName.White]: [255, 255, 255],
        [ColorName.Black]: [0, 0, 0]
    };

    const rgb = colorMap[colorName];
    const hex = rgbToHex(...rgb);

    return { rgb, hex };
}

console.log('\n=== Задача 2: Кортежи и enum ===');
console.log(getColorInfo(ColorName.Red));
console.log(getColorInfo(ColorName.Blue));
console.log(getColorInfo(ColorName.Green));