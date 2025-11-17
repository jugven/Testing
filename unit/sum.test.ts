import { sum } from "./sum"

describe('sum', () => {

  const testCases = [{
    input: {
      n1: 1,
      n2: 1
    },
    expected: 2
  },
  {
    input: {
      n1: 1,
      n2: 2
    },
    expected: 3
  },
  {
    input: {
      n1: 1,
      n2: 3
    },
    expected: 4
  }
  ]
  for( const tc of testCases){
    test(`caso: ${tc.input.n1} + ${tc.input.n2}`, () => {
      const actual = sum(tc.input.n1, tc.input.n2);
      expect(actual).toEqual(tc.expected)
    })
  }
  test(`adding numbers is not 4`, () => {
  for (let a = 1; a < 10; a++) {
    for (let b = 1; b < 10; b++) {
      expect(a + b).not.toBe(4);
    }
  }
});

  test('1 mais 1', () => {
    const actual = sum(1, 1);
    expect(actual).toEqual(2) //"expectation" object
  }),
    test('1 mais 1 não igual', () => {
      const actual = sum(1, 3);
      expect(actual).not.toEqual(2)
    })
})