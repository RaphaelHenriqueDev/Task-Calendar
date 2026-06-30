import { publicUserSchema } from "../users/user-schemas";

const authDataSchema = {
  type: "object",
  properties: {
    user: publicUserSchema,
    token: { type: "string" }
  },
  required: ["user", "token"]
} as const;

export const registerSchema = {
  body: {
    type: "object",
    required: ["name", "email", "password"],
    properties: {
      name: { type: "string", minLength: 2 },
      email: { type: "string", format: "email" },
      password: { type: "string", minLength: 8 }
    },
    additionalProperties: false
  },
  response: {
    201: {
      type: "object",
      properties: {
        success: { type: "boolean" },
        data: authDataSchema
      },
      required: ["success", "data"]
    }
  }
} as const;

export const loginSchema = {
  body: {
    type: "object",
    required: ["email", "password"],
    properties: {
      email: { type: "string", format: "email" },
      password: { type: "string", minLength: 8 }
    },
    additionalProperties: false
  }
} as const;
