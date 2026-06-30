import type { FastifyError, FastifyReply, FastifyRequest } from "fastify";
import { ValidationError as SequelizeValidationError, UniqueConstraintError } from "sequelize";
import { AppError } from "./app-error";

export function errorHandler(error: FastifyError | Error, _request: FastifyRequest, reply: FastifyReply) {
  if (error instanceof AppError) {
    return reply.status(error.statusCode).send({
      success: false,
      error: {
        code: error.code,
        message: error.message
      }
    });
  }

  if ("validation" in error && error.validation) {
    return reply.status(400).send({
      success: false,
      error: {
        code: "VALIDATION_ERROR",
        message: "Dados de entrada invalidos"
      }
    });
  }

  if (error instanceof UniqueConstraintError) {
    return reply.status(400).send({
      success: false,
      error: {
        code: "VALIDATION_ERROR",
        message: "Registro duplicado"
      }
    });
  }

  if (error instanceof SequelizeValidationError) {
    return reply.status(400).send({
      success: false,
      error: {
        code: "VALIDATION_ERROR",
        message: "Dados de entrada invalidos"
      }
    });
  }

  return reply.status(500).send({
    success: false,
    error: {
      code: "INTERNAL_ERROR",
      message: "Erro interno do servidor"
    }
  });
}
