import mongoose from "mongoose";
import { Data_Base_Name } from "../constants.js";

const Connect_DataBase = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URI}/${Data_Base_Name}`,
    );
    console.log("MongoDB Connection successfull..");
  } catch (error) {
    console.log("Database Connection error: ", error);
    process.exit(1);
  }
};

export default Connect_DataBase;
