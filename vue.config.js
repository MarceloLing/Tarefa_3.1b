module.exports = {
  devServer: {
    proxy: 'http://localhost:3000',
     clientLogLevel: 'info' // ou 'warn', 'error'
  }
}
 