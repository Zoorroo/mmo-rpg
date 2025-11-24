const {Server} = require('socket.io');
let io = null;

const connect = (server) => {
    io = new Server(server, {
        cors: {
            origin: "*",
            methods: ["GET", "POST"]
        }
    });

    io.on('connection', (socket) => {
        console.log("Client connecté :", socket.id);
    });
    return io;
}

const getSocket = () => {
    if(!io){
        throw new Error('socket non connecté');
    }
    return io;
}

module.exports = {connect, getSocket};