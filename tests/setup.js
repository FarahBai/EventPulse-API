import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import { beforeAll, afterAll } from "@jest/globals";
import User from "../models/User.js";

dotenv.config({ path: ".env.test" });

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI);

  // Ensure the default admin exists for integration tests
  const adminEmail = "admin@metrosync.com";
  const existingAdmin = await User.findOne({ email: adminEmail });

  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash("Admin123!", 10);

    await User.create({
      email: adminEmail,
      passwordHash,
      role: "admin",
    });
  }
});

afterAll(async () => {
  await mongoose.connection.close();
});