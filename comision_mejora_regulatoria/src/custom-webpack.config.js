// Se requiere el módulo 'webpack-obfuscator', que se utiliza para ofuscar el código JavaScript.
const WebpackObfuscator = require('webpack-obfuscator');
// Exporta un objeto de configuración de Webpack.
module.exports = {
  // 'plugins' es un array de plugins que Webpack debería usar. En este caso, si la aplicación está en producción, se añade 'WebpackObfuscator' para ofuscar el código.
  plugins: [
    process.env.NODE_ENV === 'production' ?
    new WebpackObfuscator({
      rotateUnicodeArray: true
    }, ['excluded_bundle_name.js']) : () => {}
  ]
}