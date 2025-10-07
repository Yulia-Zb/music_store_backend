import { Roles } from "../../models/User.js";

const userSchema = {
  type: "object",
  properties: {
    _id: {
      type: "string",
      description: "User ID in ObjectId format",
      example: "507f1f77bcf86cd799439011",
      readOnly: true,
    },
    firstName: {
      type: "string",
      description: "The user's first name.",
      minLength: 2,
      example: "Alex",
    },
    lastName: {
      type: "string",
      description: "The user's last name.",
      minLength: 2,
      example: "Smith",
    },
    email: {
      type: "string",
      description: "The user's unique email address.",
      format: "email",
      example: "alex.smith@mail.kz",
    },
    password: {
      type: "string",
      description: "The user's password",
      example: "Qwerty123!",
      writeOnly: true,
    },
    role: {
      type: "string",
      description: "The user's assigned role in the system.",
      enum: Object.values(Roles),
      default: Roles.USER,
      example: Roles.USER,
    },
  },
};

export default userSchema;
