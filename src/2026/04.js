const { splitClean } = require('../util/inputUtils')
const validColors = ['r', 'o', 'y', 'g', 'b', 'v']
const MISSING_COLOR_CHAR = '?'
const DEBUG = true

const barcodeToSet = barcode => new Set(barcode.filter(c => c !== MISSING_COLOR_CHAR))

const reduceBarcode = (barcode) => {
  const barcodeColorsSet = barcodeToSet(barcode)
  let printerPattern = ''
  if (barcodeColorsSet.size === 0) {
    // All ?
    printerPattern += validColors[0]
  } else if (barcodeColorsSet.size === 1) {
    // Single color and all ?
    printerPattern += Array.from(barcodeColorsSet)[0]
  } else {
    // All colors or mixture
    // do the thing
    printerPattern = buildPattern(barcode)
  }
  console.log(`Barcode: ${barcode.join('')} => Instructions: ${printerPattern} Count: ${printerPattern.length}`)
  return { instructions: printerPattern, count: printerPattern.length }
}

const checkPattern = (barcode, candidatePattern) => {
  let candidateValid = true
  let i = 0
  while(candidateValid && i < barcode.length) {
    // Step through barcode in chunks the size of the candidate pattern
    const barcodeChunk = barcode.slice(i, i + candidatePattern.length)
    if (DEBUG) console.log(`Chunk: ${barcodeChunk} starting at ${i} of barcode ${barcode} pattern: ${candidatePattern.join('')}`)
    for(let j = 0; j < barcodeChunk.length; j++) {
      const moduloIndex = j % barcode.length
      if (DEBUG) console.log(`Comparing candidate: ${candidatePattern[moduloIndex]} to barcode chunk: ${barcodeChunk[moduloIndex]}`)
      // If the barcode value is a solid color, and the candidate is a wildcard, replace the candidate with the barcode value
      if(validColors.includes(barcodeChunk[moduloIndex]) && candidatePattern[moduloIndex] === MISSING_COLOR_CHAR) {
        candidatePattern[moduloIndex] = barcodeChunk[moduloIndex]
        if (DEBUG) console.log(`Barcode was ${barcodeChunk[moduloIndex]}, updating candidate pattern to: ${candidatePattern.join('')}`)
      } else if (barcodeChunk[moduloIndex] === MISSING_COLOR_CHAR && candidatePattern[moduloIndex] === MISSING_COLOR_CHAR) {
        // if barcode is a wildcard, and candidate is a wildcard, replace candidate with a wildcard (no-op)
        if (DEBUG) console.log(`Barcode and candidate both wildcards, continuing.`)
      } else if (validColors.includes(barcodeChunk[moduloIndex]) && validColors.includes(candidatePattern[moduloIndex]) && barcodeChunk[moduloIndex] !== candidatePattern[moduloIndex]) {
        // if the barcode is a color and the candidate is a color, and they do not match, then this pattern is invalid, and we need to try a new candidate pattern
        if (DEBUG) console.log(`Barcode and candidate both colors, but do not match. Candidate pattern invalid.`)
        return false
      }
    }
    i += candidatePattern.length
  }
  return candidateValid
}

const buildPattern = (barcode) => {
  const barcodeSet = barcodeToSet(barcode)
  // The bare minimum would be the set of existing colors repeating in some permutation
  let candidatePattern = MISSING_COLOR_CHAR.repeat(barcodeSet.size).split('')
  while(!checkPattern(barcode, candidatePattern)) {
    // If the candidate pattern is invalid, we need to add a wildcard to the end of the candidate pattern and try again
    candidatePattern = MISSING_COLOR_CHAR.repeat(candidatePattern.length + 1).split('')
  }
  return candidatePattern
}

module.exports = (input) => {
  const barcodes = splitClean(input)
  const part1 = barcodes.map(barcode => reduceBarcode(barcode.split(''))).reduce((acc, b) => {
    acc += b.count
    return acc
  }, 0)

  const part2 = reduceBarcode(barcodes.join('').split('')).count

  return { part1, part2 }
}
