import dotenv from "dotenv";
import mongoose from "mongoose";
import { beforeAll, afterAll } from "@jest/globals";

dotenv.config({ path: ".env.test" });

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI);
});

afterAll(async () => {
  await mongoose.connection.close();
});