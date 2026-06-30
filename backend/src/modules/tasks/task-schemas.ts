const taskStatusSchema = { type: "string", enum: ["pending", "done"] } as const;
const dateOnlySchema = { type: "string", pattern: "^\\d{4}-\\d{2}-\\d{2}$" } as const;

export const taskResponseSchema = {
  type: "object",
  properties: {
    id: { type: "string" },
    title: { type: "string" },
    description: { type: ["string", "null"] },
    status: taskStatusSchema,
    dueDate: { anyOf: [dateOnlySchema, { type: "null" }] },
    userId: { type: "string" },
    createdAt: { type: "string" },
    updatedAt: { type: "string" }
  },
  required: ["id", "title", "description", "status", "dueDate", "userId", "createdAt", "updatedAt"]
} as const;

export const listTasksSchema = {
  querystring: {
    type: "object",
    properties: {
      status: taskStatusSchema
    },
    additionalProperties: false
  }
} as const;

export const taskParamsSchema = {
  params: {
    type: "object",
    required: ["id"],
    properties: {
      id: { type: "string" }
    },
    additionalProperties: false
  }
} as const;

export const createTaskSchema = {
  body: {
    type: "object",
    required: ["title"],
    properties: {
      title: { type: "string", minLength: 3 },
      description: { type: "string" },
      status: taskStatusSchema,
      dueDate: dateOnlySchema
    },
    additionalProperties: false
  }
} as const;

export const updateTaskSchema = {
  body: {
    type: "object",
    required: ["title", "status"],
    properties: {
      title: { type: "string", minLength: 3 },
      description: { type: "string" },
      status: taskStatusSchema,
      dueDate: dateOnlySchema
    },
    additionalProperties: false
  },
  ...taskParamsSchema
} as const;

export const updateTaskStatusSchema = {
  body: {
    type: "object",
    required: ["status"],
    properties: {
      status: taskStatusSchema
    },
    additionalProperties: false
  },
  ...taskParamsSchema
} as const;
