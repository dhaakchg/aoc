const solution = require('./03')
const tests = [
  { grid: `#...#\n.....\n.....\n.....\n#...#`, part1: 1, part2: 1 },
  { grid: `.#..#\n.....\n.....\n.#..#\n.....`, part1: 1, part2: 1 },
  { grid: `.....\n.....\n.##..\n.##..\n.....`, part1: 1, part2: 1 },
  { grid: `#.###\n.##.#\n##.##\n.#.#.\n.##.#`, part1: 1, part2: 5 },
  { grid: `#..#\n.##.\n.##.\n#..#`, part1: 2, part2: 2 },
  { grid: `#...#\n.....\n..#.#\n.....\n#.#.#`, part1: 2, part2: 2 },
  { grid: `#...#..\n.......\n..#...#\n.......\n#...#..\n.......\n..#...#`, part1: 2, part2: 4 },
  { grid: `.##..\n.##.#\n.....\n#.##.\n..##.`, part1: 2, part2: 3},
  { grid: `#.#.#\n.....\n#.#.#\n.....\n#.#.#`, part1: 5, part2: 6 },
  { grid: `#####\n#####\n#####\n#####\n#####`, part1: 30, part2: 50 },
]

test.each(tests)('Day 03', ({ grid, part1, part2 }) => {
    expect(solution(grid)).toEqual({ part1, part2 })
})
