const solution = require('./02')
const primer1 = [
  { program: 'obbvb', part1: 16 },
  { program: 'roygbv', part1: 11 },
  { program: 'vbgyor', part1: 30 },
  { program: 'vvvvvv', part1: 35 }
]

// test.each(primer1)('Day 02 p1', ({ program, part1 }) => {
//     expect(solution(program).part1).toEqual(part1)
// })

const primer2 = [
  { program: 'rybryb', part2: 32 },
  { program: 'vrvbvg', part2: 33 },
  { program: 'groovyyoyo', part2: 55 },
  { program: 'roygbvroygbvroygbv', part2: 103 }
]
test.each(primer2)('Day 02 p2', ({ program, part2 }) => {
  expect(solution(program).part2).toEqual(part2)
})