import { NextFunction , Request , Response } from "express";
import jwt from "jsonwebtoken";
import { JWT_KEY } from "./config";
import { string } from "zod";

export const userMiddlerware = (req:Request,res:Response,next:NextFunction) =>{
    const token = req.headers.token;
    const decodedInformation = jwt.verify(token as string,JWT_KEY);
    if(decodedInformation){
        //@ts-ignore
        req.id = decodedInformation.id;
        next();
    }else{
        res.status(411).json({
            msg: "You are not logged in"
        })
    }
} 