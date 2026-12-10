


import { StatusCodes } from 'http-status-codes';
import {v4 as uuidv4} from 'uuid';

import channelRepository from '../repositories/channelRepository';
import workspaceRepository from '../repositories/workspaceRepository.js'
import ClientError from '../utils/errors/clientError';
import ValidationError from '../utils/errors/validationError.js';






const isUserAdminOfWorkspace = (workspace , userId) => {
    console.log(workspace.members , userId);
    const response = workspace.members.find(
        (member) =>
        (member.memberId.toString() == userId ||
    member.memberId._id.toString() == userId) &&
    member.role === 'admin'
    )
    console.log(response);
    return response;
}


const isUserMemberOfWorkspace = (workspace , userId) => {
    return workspace.members.find(
        ((member) => member.memberId.toString() == userId)
    )
}

/*
const isChannelAlreadyPartOfWorkspace = (workspace , channelName) => {
    return workspace.channel.find(
        (channel) => channel.Name.toLowercase() == channelName.toLowercase()
    )
}
*/


export const createWorkspaceService = async(workspaceData) => {

    try {
        const joincode = uuidv4().substring(0,6).toUpperCase();

        const response = await workspaceRepository.create({
            name : workspaceData.name,
            description : workspaceData.description,
            joincode

        })

        await workspaceRepository.addMemberToWorkspace(
            response._id,
            workspaceData.owner,
            'admin'
        )

        const updatedWorkspace = await 
        workspaceRepository.addChannelToWorkspace(response._id , 'general');
        return updatedWorkspace;

        
    } catch (error) {
        
    console.log('create workspace service error' , error);

    if (error.name === 'ValidationError') {
        throw new ValidationError(
            { error: error.errors },
            error.message
        );
    }

    // Catch both MongoServerError and MongooseError wrapping E11000 duplicate keys
    if (error.code === 11000 || (error.name === 'MongooseError' && error.message.includes('exist'))) {
        throw new ValidationError(
            {
                error: ['A workspace with same details  already exist']
            },
            'A workspace with same details  already exist'
        );
    }
    throw error;
    }
}


export const getWorkspaceUserIsMemberOfService = async(userId) => {
    try {
        const response = await workspaceRepository.fetchAllWorkspaceByMemberId(userId);
        return response;
    } catch (error) {
        console.log('Get workspace user Service error' , error);
        throw error;
    }
} 


export const deleteWorkspaceService = async(workspaceId , userId) => {
    try {
        const workspace = await workspaceRepository.getById(workspaceId);
        if(!workspace){
            throw new ClientError({
                explanation : 'Invalid data sent from the client',
                message : 'Workspace not found',
                statusCodes : StatusCodes.NOT_FOUND
            })

            
        }
        console.log(workspace.members , userId);
        const isAllowed = isUserAdminOfWorkspace(workspace , userId);
        if(isAllowed){
            await channelRepository.deleteMany(workspace.channels);

            const response = await workspaceRepository.delete(workspaceId);
            return response;

        }

        throw new ClientError({
            explanation : 'User is not an admin these',
            message : 'User is not allowed to delete the workspace u should be an admin',
            statusCodes : StatusCodes.UNAUTHORIZED
        })
    } catch (error) {
        console.log('Delete workspace service error' , error);
        throw error;
    }
}


export const getWorkspaceService = async(workspaceId , userId) => {
    try {
        const workspace = await workspaceRepository.getById(workspaceId);
        if(!workspace){
            throw new ClientError({
                explanation : 'Invalid data sent from the clinet',
                message : 'Workspace not found',
                statusCodes : StatusCodes.NOT_FOUND
            })
        }

        const isMember = isUserMemberOfWorkspace(workspace , userId);
        if(isMember){
            throw new ClientError ({
                explanation : 'Invalid data sent from the client',
                message : 'User is not a member of workspace',
                statusCodes : StatusCodes.UNAUTHORIZED
            })
        }
        return workspace;

    } catch (error) {
        console.log('Get workspace service error' , error);
        throw error;
    }

}