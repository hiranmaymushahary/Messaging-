
import { StatusCodes } from 'http-status-codes';

import User from '../schema/user.js';
import Workspace from '../schema/workspace.js';
import ClientError from '../utils/errors/clientError.js';
import crudRepository from './crudRepository.js';


const workspaceRepository = {
    ...crudRepository(Workspace),

    getWorkspaceDetailsById : async function (workspaceId) {
        const workspace = await Workspace.findById(workspaceId)
        .populate('members.memberId' , 'username email avatar')
        .populate('channels');

        return workspace;
    },

    getWorkspaceByName : async function (workspaceName) {
        const workspace = await Workspace.findOne({
            name : workspaceName
        });

        if(!workspace){
            throw new ClientError({
                explanation : 'Invalid data sent from the client',
                message : 'Workspace not found',
                statusCode : StatusCodes.NOT_Found
            });
        }

        return workspace;


    },

    getWorkSpaceByJoinCode : async function (joinCode) {
        const workspace = await Workspace.findOne({
            joinCode : joinCode
        })

        if(!workspace){
            throw new ClientError({
                explanation : 'Invalid data sent from the client',
                message : 'Workspace not found',
                statusCodes : StatusCodes.NOT_Found
            })
        }
        return workspace;
    },

    addMemberToWorkspace : async function (memberId , workspaceId , role) {
        const workspace = await Workspace.findById(workspaceId);

        if(!workspace){
            throw new ClientError({
                explanation : 'Invalid data sent from the client',
                message : 'Workspace not found',
                statusCodes : StatusCodes.NOT_Found
            })
        }

        const isValidUser = await User.findById(memberId);
        if(!isValidUser){
            throw new ClientError({
                explanation : 'Invalid data sent from the client',
                message : 'User not found',
                statusCodes : StatusCodes.NOT_FOUND
            })
        }

        const isMemberAlreadyPartOfWorkspace = workspace.members.find(
            (member) => member.memberId == memberId
        )

        if(isMemberAlreadyPartOfWorkspace){
            throw new ClientError({
                explanation : 'Invalid data sent from the client',
                message : 'User is already a member of workspace',
                statusCodes : StatusCodes.FORBIDDEN
            })
        }
        workspace.members.push({
            memberId,
            role
        });

        await workspace.save();
        return workspace;
    }
};

export default workspaceRepository;

