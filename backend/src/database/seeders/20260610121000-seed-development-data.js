"use strict";

const bcrypt = require("bcryptjs");

const ADMIN_ID = "7a9d6a1a-90d1-4a31-a8ef-8619f168a000";
const USER_ID = "7a9d6a1a-90d1-4a31-a8ef-8619f168a001";

module.exports = {
  async up(queryInterface) {
    const now = new Date();

    await queryInterface.bulkInsert("users", [
      {
        id: ADMIN_ID,
        name: "Administrator",
        email: "admin@example.com",
        password_hash: await bcrypt.hash("Admin123!", 10),
        created_at: now,
        updated_at: now
      },
      {
        id: USER_ID,
        name: "Test User",
        email: "user@example.com",
        password_hash: await bcrypt.hash("User123!", 10),
        created_at: now,
        updated_at: now
      }
    ]);

    await queryInterface.bulkInsert("tasks", [
      {
        id: "7a9d6a1a-90d1-4a31-a8ef-8619f168a100",
        title: "Configurar ambiente",
        description: null,
        status: "done",
        due_date: null,
        user_id: USER_ID,
        created_at: now,
        updated_at: now
      },
      {
        id: "7a9d6a1a-90d1-4a31-a8ef-8619f168a101",
        title: "Criar primeira tarefa",
        description: null,
        status: "pending",
        due_date: null,
        user_id: USER_ID,
        created_at: now,
        updated_at: now
      }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("tasks", {
      id: [
        "7a9d6a1a-90d1-4a31-a8ef-8619f168a100",
        "7a9d6a1a-90d1-4a31-a8ef-8619f168a101"
      ]
    });
    await queryInterface.bulkDelete("users", {
      id: [ADMIN_ID, USER_ID]
    });
  }
};
