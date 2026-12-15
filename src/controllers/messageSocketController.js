import { createMessageService } from "../services/messageService.js";
import { NEW_MESSAGE_EVENT } from "../utils/common/evenConstant.js";
import { NEW_MESSAGE_RECEIVED_EVENT } from "../utils/common/evenConstant.js";


export default function messageHandlers(io , socket){
    socket.on(NEW_MESSAGE_EVENT , async function createMessageHandler(data , cb){
        const messageResponse = await  createMessageService(data);
        socket.broadcast.emit(NEW_MESSAGE_RECEIVED_EVENT , messageResponse)
        cb({
            success : true,
            message : 'Succesfully created the message',
            data : messageResponse
        })
    
     });
}



