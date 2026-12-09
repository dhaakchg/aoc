module.exports = (string) => {
  if(process.env.DEBUG === 'true') {
    console.log(string)
  }
}