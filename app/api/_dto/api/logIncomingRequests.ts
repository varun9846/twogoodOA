import logger from "@/app/core/logging/winston";

export default async (req) => {

    let body = "";
    try {
        body = await req.json();
        if (body) {
            body = JSON.stringify(body, null);
            body = body.replaceAll("\"", "");
        }
    } catch(e) {
        throw Error('Invalid JSON In Body');
    }
    // logger.info(`HTTP ${req.method} ${req.url} body: ${body}`);

};