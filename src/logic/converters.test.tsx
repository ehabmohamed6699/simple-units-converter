import {
  binaryToDecimal,
  binaryToHexadecimal,
  binaryToOctal,
  decimalToBinary,
  decimalToHexadecimal,
  decimalToOctal,
  hexadecimalToBinary,
  hexadecimalToDecimal,
  hexadecimalToOctal,
  octalToBinary,
  octalToDecimal,
  octalToHexadecimal,
} from './converters';
import { describe, test, expect } from 'vitest';

describe('converter functions', () => {
  describe('binary conversions', () => {
    test('binaryToDecimal converts binary to decimal', () => {
      expect(binaryToDecimal('11111111')).toBe(255);
      expect(binaryToDecimal('1')).toBe(1);
      expect(binaryToDecimal('0')).toBe(0);
      expect(binaryToDecimal('00000000')).toBe(0);
      expect(binaryToDecimal('1010')).toBe(10);
    });

    test('binaryToHexadecimal converts binary to hexadecimal', () => {
      expect(binaryToHexadecimal('11111111')).toBe('FF');
      expect(binaryToHexadecimal('1')).toBe('1');
      expect(binaryToHexadecimal('0')).toBe('0');
      expect(binaryToHexadecimal('00000000')).toBe('0');
      expect(binaryToHexadecimal('1010')).toBe('A');
    });

    test('binaryToOctal converts binary to octal', () => {
      expect(binaryToOctal('11111111')).toBe('377');
      expect(binaryToOctal('1')).toBe('1');
      expect(binaryToOctal('0')).toBe('0');
      expect(binaryToOctal('00000000')).toBe('0');
      expect(binaryToOctal('1010')).toBe('12');
    });
  });

  describe('decimal conversions', () => {
    test('decimalToBinary converts decimal to binary', () => {
      expect(decimalToBinary(0)).toBe('0');
      expect(decimalToBinary(1)).toBe('1');
      expect(decimalToBinary(10)).toBe('1010');
      expect(decimalToBinary(255)).toBe('11111111');
    });

    test('decimalToHexadecimal converts decimal to hexadecimal', () => {
      expect(decimalToHexadecimal(0)).toBe('0');
      expect(decimalToHexadecimal(1)).toBe('1');
      expect(decimalToHexadecimal(10)).toBe('A');
      expect(decimalToHexadecimal(16)).toBe('10');
      expect(decimalToHexadecimal(255)).toBe('FF');
    });

    test('decimalToOctal converts decimal to octal', () => {
      expect(decimalToOctal(0)).toBe('0');
      expect(decimalToOctal(1)).toBe('1');
      expect(decimalToOctal(10)).toBe('12');
      expect(decimalToOctal(255)).toBe('377');
    });
  });

  describe('hexadecimal conversions', () => {
    test('hexadecimalToBinary converts hexadecimal to binary', () => {
      expect(hexadecimalToBinary('FF')).toBe('11111111');
      expect(hexadecimalToBinary('0')).toBe('0');
      expect(hexadecimalToBinary('1')).toBe('1');
      expect(hexadecimalToBinary('1A')).toBe('11010');
      expect(hexadecimalToBinary('0000000000')).toBe('0');
      expect(hexadecimalToBinary('A')).toBe('1010');
    });

    test('hexadecimalToDecimal converts hexadecimal to decimal', () => {
      expect(hexadecimalToDecimal('FF')).toBe(255);
      expect(hexadecimalToDecimal('0')).toBe(0);
      expect(hexadecimalToDecimal('1A')).toBe(26);
      expect(hexadecimalToDecimal('0000000000')).toBe(0);
      expect(hexadecimalToDecimal('1')).toBe(1);
      expect(hexadecimalToDecimal('A')).toBe(10);
    });

    test('hexadecimalToOctal converts hexadecimal to octal', () => {
      expect(hexadecimalToOctal('0')).toBe('0');
      expect(hexadecimalToOctal('1')).toBe('1');
      expect(hexadecimalToOctal('A')).toBe('12');
      expect(hexadecimalToOctal('0000000000')).toBe('0');
      expect(hexadecimalToOctal('1A')).toBe('32');
      expect(hexadecimalToOctal('FF')).toBe('377');
    });
  });

  describe('octal conversions', () => {
    test('octalToBinary converts octal to binary', () => {
      expect(octalToBinary('377')).toBe('11111111');
      expect(octalToBinary('0')).toBe('0');
      expect(octalToBinary('1')).toBe('1');
      expect(octalToBinary('12')).toBe('1010');
      expect(octalToBinary('0000000000')).toBe('0');
    });

    test('octalToDecimal converts octal to decimal', () => {
      expect(octalToDecimal('377')).toBe(255);
      expect(octalToDecimal('0')).toBe(0);
      expect(octalToDecimal('1')).toBe(1);
      expect(octalToDecimal('12')).toBe(10);
    });

    test('octalToHexadecimal converts octal to hexadecimal', () => {
      expect(octalToHexadecimal('377')).toBe('FF');
      expect(octalToHexadecimal('0')).toBe('0');
      expect(octalToHexadecimal('1')).toBe('1');
      expect(octalToHexadecimal('12')).toBe('A');
      expect(octalToHexadecimal('0000000000')).toBe('0');
    });
  });
});



