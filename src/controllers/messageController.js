import { StatusCodes } from "http-status-codes";

import { getMessageService } from "../services/messageService.js";
import { customErrorResponse , internalErrorResponse , 
    successResponse } from "../utils/common/responseObject.js";




export const getMessage = async(req , res) => {
    try {
        const message = await getMessageService(
            {
                channelId : req.params.channelId

            }, req.query.page || 1 ,   req.query.limit || 20 , req.user
        )

        return res.status(StatusCodes.OK)
        .json(successResponse(message , 'Messages Fetched Succesfully'))


    } catch (error) {
        console.log('User Controller error' , error);


        if(error.statusCode){
            return res.status(error.statusCode).json(customErrorResponse(error));
        }


        return res
        .status(StatusCodes.INTERNAL_SERVER_ERROR)
        .json(internalErrorResponse(error));
    
    }
}