import { Router } from "express";
import { ProductController } from "../controllers/products.controller.ts";
import { isAuthMiddleware } from "../middlewares/auth.ts";
import { paginationValidator } from "../validators/pagination.ts";
import { validate } from "../middlewares/validateData.ts";
import { hasRole, isAdmin } from "../middlewares/isAdmin.ts";

export class ProductRoutes {
    static get router(): Router {
        const router = Router();
        const productController = new ProductController();

        router.get('/', isAuthMiddleware,isAdmin, paginationValidator, validate, productController.getProducts);
        router.get('/:id', productController.getProductById);
        router.post('/', isAuthMiddleware, hasRole(['admin', 'manager']), productController.createProduct);
        router.put('/:id', productController.updateProductById);
        router.delete('/:id', productController.deleteProductById);

        return router;
    }
}

