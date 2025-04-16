import { HttpStatusCode } from "axios";
// import logger from "@/app/core/logging/winston";
import { NextRequest } from "next/server";

export default class ResponseDTO {
    
    statusCode: HttpStatusCode;
    message: String = "";
    error: Boolean = false;
    data: any | {
        total: Number,
        page: Number,
        pageSize: Number,
        list: any
    };

    handleError(error: any, request: NextRequest) {
        this.error = true;

        if (error && error.name && (error.name == "ZodError" || error.name == "StopError" )) {
            this.statusCode = HttpStatusCode.BadRequest;
        } else {
            this.statusCode = HttpStatusCode.InternalServerError;
        }
        if (!error) this.message = "System Error";
        else if (error.issues && error.issues[0] && error.issues[0].message) { 
            this.message = error.issues[0].message; 
        } 
        else if (error.message) { 
            this.message = error.message;
        }
        else this.message = error;

        console.log(this);

        this.data = null;
        // logger.error(this.message);
    }

    setData(data: any) {
        this.statusCode = HttpStatusCode.Ok;
        this.error = false;
        this.message = "Success";
        this.data = data;
    }

}