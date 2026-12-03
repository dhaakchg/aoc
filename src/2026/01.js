const {splitClean} = require('../util/inputUtils')
const { itemFrequencies } = require('../util/helpers')


module.exports = (input) => {
  const frequencies = itemFrequencies(splitClean(input))
  const part1 = [...frequencies.keys()].slice(0, 3).reduce((acc, curr) => acc * parseInt(curr), 1)
  const part2 = [...frequencies.keys()].slice(-3).reduce((acc, curr) => acc * parseInt(curr), 1)
  return { part1, part2 }
}
