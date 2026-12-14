

export default function messageHandlers(io , socket){
    socket.on('messageFromClient' , (data) => {
           console.log('Message From Client' , data);
       
           io.emit('new message' , data.toUpperCase()); // broadcast
        })
}