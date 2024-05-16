import { HttpStatusCode } from "axios";
import logger from "@/core/logging/winston";
import { NextRequest } from "next/server";

export default class ResponseDTO {
    
    statusCode: HttpStatusCode;
    message: String = "";
    error: Boolean = false;
    data: any;

    handleError(error: any, request: NextRequest) {
        this.error = true;
        if (error && error.name && error.name == "ZodError") {
            this.statusCode = HttpStatusCode.BadRequest;
        }
        this.message = error;
        this.data = null;
        logger.error(error);
        logger.error(request);
    }

    setData(data: any) {
        this.statusCode = HttpStatusCode.Ok;
        this.error = false;
        this.message = "Success";
        this.data = data;
    }

}