const {splitClean} = require('../util/inputUtils')
const { permutate } = require('../util/helpers')
const logger = require('../util/logger')

class Button {
  constructor (type, value) {
    this.type = type
    this.value = value
  }

  toString() {
    switch (this.type) {
      case 'append':
        return `[${this.value}]`
      case 'mult':
        return `[*${this.value}]`
      case 'div':
        return `[/${this.value}]`
      case 'repl':
        return `[${this.value[0]}->${this.value[1]}]`
      case 'octal':
        return '[oct]'
      case 'backspace':
        return '[bksp]'
      default:
        return ''
    }
  }
}

class FancyMicrowave {
  constructor (config) {
    this.buttons = this.parseButtons(config)
    this.screen = 0
    this.screenLimit = 9999
  }

  // [9] [*9] [/2] [1->9] [oct] [bksp]
  // [*9] [7] [0->2] [*6] [9] [oct] [bksp] [1->9] [/3]
  // { append: [9], mult: [9], div: [2], repl: [[1, 9]], octal: ['oct'], backspace: ['bksp'] }
  parseButtons(input) {
    const BUTTON_RE = /\[(?:(?<repl>\d+->\d+)|\*(?<mult>\d+)|\/(?<div>\d+)|(?<append>\d+)|(?<octal>oct)|(?<backspace>bksp))\]/g
    const BUTTON_VALUE = {
      repl: v => v.split('->').map(Number),
      octal: String,
      backspace: String,
    }
    const buttons = { append: [], mult: [], div: [], repl: [], octal: [], backspace: [], raw: [] }
    if (input) {
      for (const { groups } of input.matchAll(BUTTON_RE)) {
        const [category, value] = Object.entries(groups).find(([, v]) => v !== undefined)
        buttons[category].push((BUTTON_VALUE[category] ?? Number)(value))
        buttons.raw.push(new Button(category, (BUTTON_VALUE[category] ?? Number)(value)))
      }
    }
    return buttons
  }

  clearScreen() {
    this.screen = 0
  }

  updateScreen(value) {
    if (value <= this.screenLimit) {
      this.screen = value
    } else {
      logger.warn(`Screen value ${value} exceeds limit of ${this.screenLimit}. Ignoring.`)
    }
  }

  pushAppend(value) {
    this.updateScreen(this.screen === 0 ? value : Number.parseInt(`${this.screen}${value}`))
  }

  pushMultiply(value) {
    this.updateScreen(this.screen * value)
  }

  pushDivide(value) {
    this.updateScreen(Math.floor(this.screen / value))
  }

  pushReplace(value) {
    this.updateScreen(Number.parseInt(`${this.screen}`.replaceAll(`${value[0]}`, `${value[1]}`)))
  }

  pushBackspace() {
    this.updateScreen(this.screen < 10 ? 0 : Number.parseInt(`${this.screen}`.slice(0, -1)))
  }

  pushOctal() {
    this.updateScreen(Number.parseInt(this.screen.toString(8)))
  }

  permuteButtons(count) {
    return permutate(this.buttons.raw, count)
    // return combinationN(this.buttons.raw, count)
  }

  pushButtonSequence(buttons) {
    this.clearScreen()
    buttons.forEach((button) => {
      switch (button.type) {
        case 'append':
          this.pushAppend(button.value)
          break
        case 'mult':
          this.pushMultiply(button.value)
          break
        case 'div':
          this.pushDivide(button.value)
          break
        case 'repl':
          this.pushReplace(button.value)
          break
        case 'octal':
          this.pushOctal()
          break
        case 'backspace':
          this.pushBackspace()
          break
        default:
          throw new Error(`Unknown button type: ${button.type}`)
      }
    })
    logger.debug(`Pushed sequence: ${buttons}: Screen was: ${this.screen}`)
    return this.screen
  }
}

module.exports = (input) => {
  const mwave = new FancyMicrowave(splitClean(input)[0])
  const p1set = new Set(mwave.permuteButtons(3).map(perm => mwave.pushButtonSequence(perm)))
  const p2set = new Set(mwave.permuteButtons(mwave.buttons.raw.length).map(perm => mwave.pushButtonSequence(perm)))
  const part1 = [...p1set].reduce((acc, cur) => acc + cur, 0)
  const part2 = [...p2set].reduce((acc, cur) => acc + cur, 0)
  return { part1, part2 }
}
