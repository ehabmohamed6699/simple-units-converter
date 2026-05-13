// Binary converters

export function binaryToDecimal(binary: string): number {
  return parseInt(binary, 2);
}

export function binaryToOctal(binary: string): string {
  const decimal = binaryToDecimal(binary);
  return decimalToOctal(decimal);
}

export function binaryToHexadecimal(binary: string): string {
  const decimal = binaryToDecimal(binary);
  return decimalToHexadecimal(decimal);
}

// Decimal converters

export function decimalToBinary(decimal: number): string {
    return decimal.toString(2);
}

export function decimalToOctal(decimal: number): string {
    return decimal.toString(8);
}

export function decimalToHexadecimal(decimal: number): string {
    return decimal.toString(16).toUpperCase();
}

// Octal converters
export function octalToBinary(octal: string): string {
  const decimal = octalToDecimal(octal);
  return decimalToBinary(decimal);
}

export function octalToDecimal(octal: string): number {
  return parseInt(octal, 8);
}

export function octalToHexadecimal(octal: string): string {
  const decimal = octalToDecimal(octal);
  return decimalToHexadecimal(decimal);
}

// Hexadecimal converters

export function hexadecimalToBinary(hexadecimal: string): string {
  const decimal = hexadecimalToDecimal(hexadecimal);
  return decimalToBinary(decimal);
}

export function hexadecimalToDecimal(hexadecimal: string): number {
    return parseInt(hexadecimal, 16);
}

export function hexadecimalToOctal(hexadecimal: string): string {  
    const decimal = hexadecimalToDecimal(hexadecimal);
    return decimalToOctal(decimal);
}
