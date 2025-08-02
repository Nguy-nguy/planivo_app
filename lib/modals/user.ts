import { Schema, model, models } from "mongoose";


const UserSchema = new Schema(
  {
    email: { type: String, required: true, unique: true },
    username: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["customer", "organizer", "admin"], required: true, default: "customer" }
  },
  { timestamps: true }
);
const User = models.User || model("User", UserSchema);

export default User;