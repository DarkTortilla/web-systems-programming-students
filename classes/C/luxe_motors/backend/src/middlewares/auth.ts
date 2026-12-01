import type { NextFunction, Request, Response } from "express";
import jwt from 'jsonwebtoken';
import User from "../models/User.ts";

export const isAuthMiddleware = async (req:Request, res:Response, next:NextFunction)=>{
    try {
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) {
            return res.status(401).json({message:'Forbidden'});
        }          
        const decoded = jwt.verify(token,"luMJOVpHYQsbzxLGfcIoCTkqdvaeSNhBDgEKmWyjrUAZwXFinRPt" ) as {userId:number};
        console.log(decoded);

        const user = await User.findByPk(decoded.userId);

        if (!user) {
            return res.status(401).json({message:'forbidden'});
        }
        if(!user.isActive){
          return res.status(403).json({message:'forbidden'});  
        }
        req.user=user;

        next();
    } catch (error) {
        res.status(500) 
    }
}