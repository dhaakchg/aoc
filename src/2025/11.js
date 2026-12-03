const {splitClean} = require('../util/inputUtils')
const { UndirectedGraph } = require('../util/UndirectedGraph')

const parseToGraph = (input) => {
  const graph = new UndirectedGraph()
  splitClean(input).map(line => {
    const { name, outputs } = line.match(/^(?<name>\w+): (?<outputs>.+)$/).groups
    return { vertex: name.trim(), edges: outputs.split(' ').map(e => e.trim()) }
  }).forEach(({ vertex, edges }) => {
    graph.addVertex(vertex, edges)
  })
  return graph
}

const findPaths = (graph, start, end, part = 1) => {
  let pathCount = 0
  let stack = [{ vertex: start, path: new Set() }] // stack
  while(stack.length) {
    const { vertex: currentVertex, path } = stack.pop()
    const currentPath = new Set([...path, currentVertex])
    if(currentVertex === end) {
      console.log(`Completed path: ${[...currentPath].join(' -> ')}`)
      if( part === 2 ) {
        if(currentPath.has('dac') && currentPath.has('fft')) {
          console.log(`\t\t **** Includes dac and fft ****`)
          pathCount++
        }
      } else {
        pathCount++
      }
    }
    const edges = graph.adjacencyList.get(currentVertex) || [];
    edges.forEach(edge => {
      if(!currentPath.has(edge)) {
        stack.push({ vertex: edge, path: currentPath })
      }
    });
  }

  return pathCount
}

module.exports = (input) => {
  const g = parseToGraph(input)
  console.log(g.dfs('you')) // just to build out the visited map
  const part1 = findPaths(g, 'you', 'out')
  const part2 = findPaths(g, 'svr', 'out', 2)
  return { part1, part2 }
}
