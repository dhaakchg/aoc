const {splitClean} = require('../util/inputUtils')
const { squaredDistance2d, combinationN } = require('../util/helpers')
const Grid = require("../util/grid");

const findVertexes = grid => grid.findAll('#')

// --- Old brute-force approach: O(n^4) over all 4-subsets of vertices ---
// const isSquare = (v1, v2, v3, v4) => {
//   if(v1 === v2 || v1 === v3 || v1 === v4) return false
//   let rowSet = new Set([v1.row, v2.row, v3.row, v4.row])
//   let colSet = new Set([v1.col, v2.col, v3.col, v4.col])
//   if ( rowSet.size !== 2 && colSet.size !== 2) return false
//
//   const distances = [
//     squaredDistance2d(v1, v2),
//     squaredDistance2d(v1, v3),
//     squaredDistance2d(v1, v4),
//     squaredDistance2d(v2, v3),
//     squaredDistance2d(v2, v4),
//     squaredDistance2d(v3, v4)
//   ].toSorted((a, b) => a - b)
//
//
//   return distances.slice(0, 4).every((v) => v === distances[0])
//     && distances[4] === distances[5]
// }
//
// const countSquares = (grid) => {
//   const vertices = findVertexes(grid)
//   grid.getRow
//   if(vertices.length < 4) return 0
//   let squareCount = 0
//   for (const [p1, p2, p3, p4] of combinationN(vertices, 4)) {
//     if(isSquare(p1, p2, p3, p4)) {
//       console.log(`Square ${p1} ${p2} ${p3} ${p4}`)
//       squareCount++
//     }
//   }
//   return squareCount
// }

// --- New approach: each '#' is a top-left corner; try every side length k ---
// Axis-aligned squares only. Roughly O(n * min(rows, cols)).
//
// allowRotated = false: axis-aligned squares only.
// allowRotated = true:  axis-aligned AND rotated squares.
//   Each square is described by corner P and side vector v = (a, b), rotated 90deg to w = (-b, a).
//   Corners: P, P+v, P+v+w, P+w. Restricting v to a >= 1, b >= 0 picks exactly one of the
//   four rotations of each square's edge vector, so every square is counted once.
//   b = 0 is the axis-aligned case.
const countSquares = (grid, allowRotated = false) => {
  const vertices = findVertexes(grid)
  const key = (r, c) => `${r},${c}`
  const set = new Set(vertices.map(v => key(v.row, v.col)))
  let squareCount = 0
  for (const { row, col } of vertices) {
    for (let a = 1; row + a < grid.rows; a++) {
      const maxB = allowRotated ? grid.cols - 1 : 0
      for (let b = 0; b <= maxB; b++) {
        if (set.has(key(row + a, col + b)) &&
            set.has(key(row + a - b, col + b + a)) &&
            set.has(key(row - b, col + a))) {
          squareCount++
        }
      }
    }
  }
  return squareCount
}

module.exports = (input) => {
  const grid = new Grid({ data: splitClean(input) })
  return { part1: countSquares(grid), part2: countSquares(grid, true) }
}
