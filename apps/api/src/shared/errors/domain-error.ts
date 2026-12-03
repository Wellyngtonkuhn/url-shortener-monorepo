export abstract class DomainError extends Error {
  public readonly code: string;
  public readonly statusCode: number;

  protected constructor(message: string, code: string, statusCode: number) {
    super(message);
    this.name = new.target.name;
    this.code = code;
    this.statusCode = statusCode;
  }
}
