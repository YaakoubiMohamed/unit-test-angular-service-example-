import { TestBed } from '@angular/core/testing';

import { Calculatrice } from './calculatrice';

describe('Calculatrice', () => {
  let service: Calculatrice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Calculatrice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('add', () => {
    it('should add two positive numbers', () => {
      // arrange
      const a = 6;
      const b = 5;
      //act
      const result = service.add(a, b);
      //assert
      expect(result).toBe(11);
    });


    it('should add a positive and a negative number', () => {
      // arrange
      const a = 6;
      const b = -5;
      //act
      const result = service.add(a, b);
      //assert
      expect(result).toBe(1);
    });

    it('should handle dicimal numbers', () => {
      // arrange
      const a = 0.1;
      const b = 0.2;
      //act
      const result = service.add(a, b);
      //assert
      expect(result).toBeCloseTo(0.3);// 0.31 || 0.32
    });
  });

  describe('divide', () => {
    it('should divide two positive numbers', () => {
      // arrange
      const a = 10;
      const b = 2;
      //act
      const result = service.divide(a, b);
      //assert
      expect(result).toBe(5);
    });

    it('should throw error when dividing by zero', () => {
      // arrange
      const a = 10;
      const b = 0;
      //act & assert
      expect(() => service.divide(a, b)).toThrowError('Division by zero is not allowed.');
    });
  });
});


