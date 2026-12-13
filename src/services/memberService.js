import { StatusCodes } from "http-status-codes";

import userRepository from "../repositories/userRepository.js";
import workspaceRepository from "../repositories/workspaceRepository.js"
import ClientError from "../utils/errors/clientError.js";
import { isUserMemberOfWorkspace } from "./workspaceService.js";



export const isMemberPartOfWorkspaceService = async(workspaceId , memberId) => {

    const workspace = await workspaceRepository.getById(workspaceId);

    if(!workspace){
        throw new ClientError({
            explanation : 'Invalid data sent from the client',
            message : 'Workspace not found',
            statusCodes : StatusCodes.NOT_FOUND
        })
    }

    const isUserMember = isUserMemberOfWorkspace(workspace , memberId);

    if(!isUserMember){
        throw new ClientError({
            explanation : 'Invalid data sent from the client',
            message : 'user is not a member of workspace',
            StatusCodes : StatusCodes.UNAUTHORIZED
        })
    }

    const user = await userRepository.getById(memberId);
    return user;

}