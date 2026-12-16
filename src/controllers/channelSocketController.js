import { JOIN_CHANNEL } from "../utils/common/evenConstant.js";

export default function  (io , socket) {
    socket.on(JOIN_CHANNEL , async function joinChannelHandler(data , cb){
        const roomId = data.channelId;
        socket.join(roomId);
        console.log(`User ${socket.id} join the channel : ${roomId}`)

        cb({

            success : true,
            message : 'Succesfully join the channel',
            data : roomId

        })

    
     });

}