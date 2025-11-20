import { HttpStatusCode } from "axios";
// import logger from "@/app/core/logging/winston";
import { NextRequest } from "next/server";

export default class ResponseDTO {
  statusCode: HttpStatusCode;
  message: String = "";
  error: Boolean = false;
  data:
    | any
    | {
        total: Number;
        page: Number;
        pageSize: Number;
        list: any;
      };

  setMessage(msg) {
    this.message = msg;
  }

  setStatusCode(statusCode) {
    this.statusCode = statusCode;
  }

  handleError(error: any, request: NextRequest) {
    this.error = true;

    // Default to 500
    this.statusCode = HttpStatusCode.InternalServerError;

    // Handle specific known errors
    if (!error) {
      this.message = "System Error";
    } else if (error.name === "AuthError") {
      this.statusCode = error.status || HttpStatusCode.Unauthorized;
      this.message = error.message || "Unauthorized access.";
    } else if (error.name === "ZodError") {
      this.statusCode = HttpStatusCode.BadRequest;
      this.message = error.issues?.[0]?.message || "Validation error.";
    } else if (error.name === "StopError") {
      this.statusCode = HttpStatusCode.BadRequest;
      this.message = error.message || "Invalid request.";
    } else if (error.message) {
      this.message = error.message;
    } else {
      this.message = String(error);
    }

    this.data = null;

    // Optional: Log with context
    console.error("Handled Error:", {
      path: request?.url,
      status: this.statusCode,
      message: this.message
    });
  }

  setData(data: any) {
    this.statusCode = HttpStatusCode.Ok;
    this.error = false;
    this.message = "Success";
    this.data = data;
  }
}
