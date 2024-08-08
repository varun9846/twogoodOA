import parserType from "../Types/GetAllResponse";

export default function parseResponse(response) {

    const lines = response.trim().split('\n');
    const parsedData = {} as parserType;

    // Parse basic information
    parsedData.op = lines[0].split('= ')[1];
    parsedData.version = lines[1].split('= ')[1];
    parsedData.result = lines[2].split('= ')[1];
    parsedData.resultcode = parseInt(lines[3].split('= ')[1], 10);

    if (parsedData.result == "ok") {
        
        parsedData.count = parseInt(lines[4].split('= ')[1], 10);
    
        // Parse headers
        if (lines[5].split('=  ')[1] != null) {
            parsedData.headers = lines[5].split('=  ')[1].split('|');
        } else {
            parsedData.headers = lines[5].split('= ')[1].split('|');
        }
        
        // Parse records
        parsedData.records = [];
        for (let i = 6; i < lines.length; i++) {
            const recordString = lines[i].split('= ')[1];
            const recordValues = recordString.split('|');
            const record = {};
            parsedData.headers.forEach((header, index) => {
                record[header] = recordValues[index];
            });
            parsedData.records.push(record);
        }

    }
    
    return parsedData;
}