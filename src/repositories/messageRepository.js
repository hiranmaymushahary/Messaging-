import Message from "../schema/message.js";
import crudRepository from "./crudRepository.js";

const messageRepository = {
    ...crudRepository(Message),

    getPaginatedmessage : async(messageParams , page , limit) => {
        const message = Message.find(messageParams)
        .sort({createdAt : -1})
        .skip((page -1) * limit)
        .limit(limit)
        .populate('senderId' , 'username email avatar')

        return message;
    }


}

export default messageRepository;


