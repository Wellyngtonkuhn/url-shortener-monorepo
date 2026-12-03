import { DomainError } from '../../../shared/errors/domain-error';
import type { HttpErrorResponse } from './http-error-response';
import { isRateLimitError } from './is-rate-limit-error';

export function mapErrorToHttp(error: unknown): HttpErrorResponse {
  if (error instanceof DomainError) {
    return {
      statusCode: error.statusCode,
      error: {
          statusCode: error.statusCode,
          error: {
            code: error.code,
            message: error.message,
          }
        },
    };
  }

  if (typeof error === "object" && error !== null && "code" in error && error.code === "FST_ERR_VALIDATION") {
    const validation = error as any;
    return {
      statusCode: 400,
      error: {
        statusCode: 400,
        error: {
          code: "VALIDATION_ERROR",
          message: "Validation failed",
          details: validation.validation.map((err: any) => ({
            field: err.instancePath.replace("/", ""),
            message: err.message,
            code: err.keyword,
          })),
        }
      },
    };
  }

  if (isRateLimitError(error)) {
  const message =
    typeof error.error?.message === 'string'
      ? error.error.message
      : typeof error.message === 'string'
        ? error.message
        : 'Limite de requisições excedido.';

  return {
    statusCode: 429,
    error: {
    statusCode: 429,
      error: {
        code: 'TOO_MANY_REQUESTS',
        message,
      }
    },
  };
}

  return {
    statusCode: 500,
    error: {
      statusCode: 500,
      error: {
        code: "INTERNAL_SERVER_ERROR",
        message: "Internal server error",
      },
    }
  };
}