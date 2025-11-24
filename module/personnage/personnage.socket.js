const {Server} = require('socket.io');
let io = null;

const connect = (server) => {
    io = new Server(server, {
        cors: {
            origin: "*",
            methods: ["GET", "POST", "PATCH", "PUT", "DELETE"]
        }
    });

    io.on('connection', (socket) => {
        console.log("Client connecté au système personnage :", socket.id);
        
        socket.on('joinPersonnage', (personnageId) => {
            socket.join(`personnage_${personnageId}`);
        });
        
        socket.on('leavePersonnage', (personnageId) => {
            socket.leave(`personnage_${personnageId}`);
        });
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