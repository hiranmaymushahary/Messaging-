import { StatusCodes } from "http-status-codes";

import { SignInService, signUpService } from "../services/userService.js"
import { customErrorResponse, internalErrorResponse,
    successResponse
 } from "../utils/common/responseObject.js";



export const signUp = async(req , res) => {
    try {
        const user = await signUpService(req.body);
        return res.status(StatusCodes.CREATED)
        .json(successResponse(user , 'User created Succesfully'))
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

export const signIn = async(req , res) => {
    try {
        const response = await SignInService(req.body);
        return res
        .status(StatusCodes.OK)
        .json(successResponse(response , 'User sign in succesfully')); 
    } catch (error) {
        console.log('Sign in controller error' , error);

        if(error.statusCode){
            return res.status(error.statusCode).json(customErrorResponse(error));
        }


        return res
        .status(StatusCodes.INTERNAL_SERVER_ERROR)
        .json(internalErrorResponse(error));
    }

}