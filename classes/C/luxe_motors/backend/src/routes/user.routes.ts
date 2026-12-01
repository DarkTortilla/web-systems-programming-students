import { Router } from "express";
import { UserController } from "../controllers/user.controller.ts";
import { isAuthMiddleware } from "../middlewares/auth.ts";
import { isAdmin } from "../middlewares/isAdmin.ts";
const userController = new UserController();

export class UserRoutes {
    static get router(): Router {
        const router = Router();
        router.use(isAuthMiddleware);
        router.get('/:id', userController.getUserById);
        router.get('/', userController.getAllUsers);
        router.post('/', userController.createUser);
        router.put('/:id', userController.updateUser);
        router.delete('/:id',isAdmin, userController.deleteUser);

        return router;
    }
}   

