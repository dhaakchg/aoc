const LEVELS = { debug: 10, info: 20, warn: 30, error: 40, silent: 100 }
const DEFAULT_LEVEL = 'info'

// Read at call time so LOG_LEVEL can change mid-run (and in tests).
const threshold = () => LEVELS[(process.env.LOG_LEVEL || DEFAULT_LEVEL).toLowerCase()] ?? LEVELS[DEFAULT_LEVEL]

const make = (level, out) => (...args) => {
  if (LEVELS[level] >= threshold()) out(`[${level.toUpperCase()}]`, ...args)
}

const logger = {
  debug: make('debug', console.log),
  info: make('info', console.log),
  warn: make('warn', console.warn),
  error: make('error', console.error),
}

module.exports = logger
