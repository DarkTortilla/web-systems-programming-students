import { Router } from "express";
import {ProductRoutes} from "./products.routes.ts";
import {UserRoutes} from "./user.routes.ts";
import { AuthRoutes } from "./auth.router.ts";
import { isAuthMiddleware } from "../middlewares/auth.ts";

export class AppRoutes {
    static get router(): Router {
        const router = Router();
        router.use("/v1/auth", AuthRoutes.router);
        router.use("/v1/products", ProductRoutes.router);
        router.use("/v1/users", UserRoutes.router);
        
        return router;
    }
}
