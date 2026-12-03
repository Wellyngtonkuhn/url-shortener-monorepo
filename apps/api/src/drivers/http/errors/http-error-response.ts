import { HttpErrorBody } from "./http-error.schema.js";

export interface HttpErrorResponse {
  statusCode: number;
  error: HttpErrorBody;
}
