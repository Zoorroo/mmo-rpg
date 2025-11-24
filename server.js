const http = require('http');
const app = require('./app');
const {connect} = require('./module/post/post.socket');

const server = http.createServer(app);
const PORT = 3000;

connect(server);

server.on('listening',() => {
    console.log('Server listening on port ' + PORT);
});

server.listen(PORT);