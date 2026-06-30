export const publicUserSchema = {
  type: "object",
  properties: {
    id: { type: "string" },
    name: { type: "string" },
    email: { type: "string" },
    createdAt: { type: "string" }
  },
  required: ["id", "name", "email", "createdAt"]
} as const;
