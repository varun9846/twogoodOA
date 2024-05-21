import ShowToast from "@/app/core/components/ToastProvider/ShowToast";
// {"message":"Invalid Credentials","error":true,"statusCode":500,"data":null}
export default (response) => {

    try {

        if (!response || response == undefined || response == null || response == "") {
            throw Error("No Response");
        }

        const { message, error, statusCode, data } = response;

        if (!(statusCode > 0)) {
            throw Error("Internal Server Error");
        }

        if (error) {
            ShowToast("error", message);
            return {
                status: false,
                data: null
            };
        }

        return {
            status: true,
            data: data
        };

    } catch (error) {
        ShowToast("error", "Internal Server Error");
        return {
            status: false,
            data: null
        };
    }

}