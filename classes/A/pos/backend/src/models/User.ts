import { DataTypes, Model } from "sequelize";
import sequelizeConnection from "../conf/sequelize.connection.ts";

const sequelize = sequelizeConnection.getSequelize();

export interface IUser extends Model {
  id: number;
  name: string;
  lastName: string;
  email: string;
  password: string;
  age: number;
  role: "admin" | "costumer";
  isActive: boolean;
  refreshToken: string | null
}

const User = sequelize.define<IUser>(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    lastName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    role: {
      type: DataTypes.ENUM("admin","manager","customer"),
      defaultValue: "customer",
    },
    age: {
      type: DataTypes.SMALLINT,
      allowNull: false,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
     refreshToken: {
      type: DataTypes.STRING,
      defaultValue: null,
    },
  },
  { timestamps: true },
);

export default User;
