const { splitClean } = require('../util/inputUtils')
const { itemFrequencies } = require('../util/helpers')
const waypointPattern = ['r', 'o', 'y', 'g', 'b', 'v']

const getDistanceBetweenWaypoints = (currentWaypoint, nextWaypoint) => {
  const start = waypointPattern.indexOf(currentWaypoint)
  const end = waypointPattern.indexOf(nextWaypoint)

  if (end === start) {
    return waypointPattern.length
  } else {
    return ((end - start) + waypointPattern.length) % waypointPattern.length
  }
}

const getProgramDistance = (program) => {
  let robot = 'r'
  let i = 0
  let totalDistance = 0
  do {
    totalDistance += getDistanceBetweenWaypoints(robot, program[i])
    robot = program[i]
    i++
  } while (i < program.length)
  return totalDistance
}

const getBestWaypoint = (currentWaypoint, remainingProgram) => {
  const bestest = remainingProgram.map((w) => {
    return [getDistanceBetweenWaypoints(currentWaypoint, w), w]
  }).sort(([a, _w1], [b, _w2]) => b - a)
  return bestest[0][1]
}

const rearrangeProgram = (program) => {
  let robot = 'r'
  let remainingProgram = [...program]

  // choose one of the remaining waypoints from the program
  const newProgram = []
  while (newProgram.length < program.length) {
    const best = getBestWaypoint(robot, remainingProgram)
    newProgram.push(best)
    remainingProgram.splice(remainingProgram.indexOf(best), 1)
    robot = newProgram[newProgram.length - 1]
  }

  return newProgram.join('')
}

module.exports = (input) => {
  const program = splitClean(input)[0].split('')
  return { part1: getProgramDistance(program), part2: getProgramDistance(rearrangeProgram(program)) }
}
