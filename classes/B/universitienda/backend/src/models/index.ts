import User from "./User.ts";
import Product from "./Product.ts";

Product.belongsTo(User);
User.hasMany(Product);

export {User, Product};