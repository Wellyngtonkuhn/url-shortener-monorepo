interface ErrorLike {
  statusCode?: unknown;
  code?: unknown;
  message?: unknown;
  error?: {
    statusCode?: unknown;
    code?: unknown;
    message?: unknown;
  };
}

export function isRateLimitError(error: unknown): error is ErrorLike {
  if (typeof error !== 'object' || error === null) return false;

  const err = error as ErrorLike;
  const statusCode = err.statusCode ?? err.error?.statusCode;
  const code = err.code ?? err.error?.code;

  return (
    statusCode === 429 ||
    code === 'FST_ERR_TOO_MANY_REQUESTS' ||
    code === 'TOO_MANY_REQUESTS'
  );
}