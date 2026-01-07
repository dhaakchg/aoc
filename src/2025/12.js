const Grid = require("../util/grid");

class Present {
  constructor(id, shapeLines) {
    this.id = Number(id.replace(':', ''))
    this.shape = new Grid({ data: shapeLines })
  }

  area() {
    return this.shape.grid.filter(cell => cell === '#').length
  }

  gridArea() {
    return this.shape.rows * this.shape.cols
  }
}

class Region {
  constructor(width, length, presentMap) {
    this.width = width
    this.length = length
    this.presentMap = presentMap
    this.regionGrid = new Grid({ rows: length, cols: width })
  }

  area() {
    return this.width * this.length
  }
}

const parseInput = (input) => {
  const chunks = input.replaceAll('\r', '').split(/\n{2}/)

  const presents = chunks.slice(0, chunks.length - 1).map(chunk => {
    const lines = chunk.split('\n').map(line => line.trim())
    return new Present(lines[0], lines.slice(1))
  })

  const regions = chunks[chunks.length - 1].split('\n').filter(Boolean).map(line => {
    const re = /^(?<width>\d+)x(?<length>\d+):\s+(?<presentMap>.*)$/
    const { width, length, presentMap } = line.match(re).groups
    return new Region(Number(width), Number(length), presentMap.split(' ').map(Number))
  })
  return { presents, regions }
}

module.exports = (input) => {
  const { presents, regions } = parseInput(input)
  const part1 = regions.reduce((acc, region) => {
    const necArea = region.presentMap.reduce((acc, pCount, index) => {
      const presentArea = presents.find(pr => pr.id === index).gridArea()
      return acc + (presentArea * pCount)
    }, 0)
    if ( region.area() >= necArea ) acc += 1
    return acc
  }, 0)

  return { part1, part2: 0 }
}
