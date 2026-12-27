// Startup file for cPanel's "Setup Node.js App". The built site is in ./site.
process.env.NODE_ENV = 'production'
process.env.HOSTNAME = '127.0.0.1'
require('./site/server.js')
