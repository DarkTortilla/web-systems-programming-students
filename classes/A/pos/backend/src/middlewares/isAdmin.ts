import type { NextFunction, Request, Response } from "express";

export const isAdmin = (req: Request, res: Response, next: NextFunction) => {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ message: "ubicate" });
  }
  next();
};

export const hasRole = (roles:string[])=> (req: Request, res: Response, next: NextFunction) => {
  if (!roles.includes(req.user?.role!) ) {
    return res.status(403).json({ message: "ubicate" });
  }
  next();
};
