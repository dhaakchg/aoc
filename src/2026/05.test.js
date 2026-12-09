const solution = require('./05')
const cases = [
  // { buttons: '', part1: 0 },
  // { buttons: '[9] [oct] [bksp]', part1: 1 },
  // { buttons: '[9] [/2] [/2]', part1: 2 },
  // { buttons: '[9] [/2]', part1: 4 },
  // { buttons: '[9] [oct] [/2]', part1: 5 },
  // { buttons: '[9] [*9] [bksp]', part1: 8 },
  // { buttons: '[9]', part1: 9 },
  // { buttons: '[9] [oct]', part1: 11 },
  // { buttons: '[9] [oct] [oct]', part1: 13 },
  // { buttons: '[9] [/2] [*9]', part1: 36 },
  // { buttons: '[9] [*9] [/2]', part1: 40 },
  // { buttons: '[9] [9] [/2]', part1: 49 },
  // { buttons: '[9] [*9]', part1: 81 },
  // { buttons: '[9] [*9] [1->9]', part1: 89 },
  // { buttons: '[9] [9]', part1: 99 },
  // { buttons: '[9] [oct] [9]', part1: 119 },
  // { buttons: '[9] [*9] [oct]', part1: 121 },
  // { buttons: '[9] [9] [oct]', part1: 143 },
  // { buttons: '[9] [*9] [*9]', part1: 729 },
  // { buttons: '[9] [*9] [9]', part1: 819 },
  // { buttons: '[9] [9] [*9]', part1: 891 },
  // { buttons: '[9] [9] [9]', part1: 999 },
  { buttons: '[9] [*9] [/2] [1->9] [oct] [bksp]', part1: 4268, part2: 35332647 }
]

test.each(cases)('Day 05', ({ buttons, part1, part2}) => {
    expect(solution(buttons)).toEqual({ part1, part2 })
})
