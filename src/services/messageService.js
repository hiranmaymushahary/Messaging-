import { StatusCodes } from "http-status-codes";

import channelRepository from "../repositories/channelRepository.js";
import messageRepository from "../repositories/messageRepository.js"
import ClientError from "../utils/errors/clientError.js";
import { isUserMemberOfWorkspace } from "./workspaceService.js";


export const getMessageService = async(messageParams , page , limit , user) => {

    const channelDetails = await channelRepository.getChannelWithWorkspaceDetails(
        messageParams.channelId)
    const messages = await messageRepository.getPaginatedmessage(
        messageParams,
        page,
        limit
    );

    const workspace = channelDetails.workspaceId;

    const isMember = isUserMemberOfWorkspace(workspace , user);
    if(!isMember){
        throw new ClientError({
            explanation : 'Invalid data sent from the client',
            message : 'User not memeber of workspace',
            statusCodes : StatusCodes.UNAUTHORIZED
        })
    }
    return messages;
}


export const createMessageService = async(message) => {
    const newMessage = await messageRepository.create(message);
    return newMessage;
}