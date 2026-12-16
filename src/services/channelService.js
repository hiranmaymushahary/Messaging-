import { StatusCodes } from 'http-status-codes';

import channelRepository from '../repositories/channelRepository.js'
import ClientError from '../utils/errors/clientError.js'
import { isUserMemberOfWorkspace } from './workspaceService.js';
import messageRepository from '../repositories/messageRepository.js';


export const getChannelByIdService = async(channelId , userId) => {

    try {
        const channel = await channelRepository.getChannelWithWorkspaceDetails(channelId);
        if(!channel || !channel.workspaceId){
            throw new ClientError({
                explanation : 'Invalid data sent from the client',
                message : 'Channel not found',
                statusCodes : StatusCodes.NOT_FOUND
            })
        }

        const isUserPartOfWorkspace = isUserMemberOfWorkspace(
            channel.workspaceId,
            userId
        );

        if(!isUserPartOfWorkspace){
            throw new ClientError({
                explanation : 'Invalid data sent from the client',
                message : 'User is not a member of workspace',
                statusCodes : StatusCodes.UNAUTHORIZED
            })
        }

        const messages = await messageRepository.getPaginatedmessage({
            channelId
        },1 , 20)

        return {
            ...channel.toObject(),
            messages
        };

        
    
    } catch (error) {
        console.log('Get channel by id service error' , error);
        throw error;
    }

}