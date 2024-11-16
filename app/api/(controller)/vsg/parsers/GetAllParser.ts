import parserType from "../Types/GetAllResponse";

// export default function parseResponse(response) {
//     const lines = response.trim().split('\n');
//     const parsedData = {} as parserType;

//     // Parse basic information
//     parsedData.op = lines[0].split('= ')[1];
//     parsedData.version = lines[1].split('= ')[1];
//     parsedData.result = lines[2].split('= ')[1];
//     parsedData.resultcode = parseInt(lines[3].split('= ')[1], 10);

//     if (parsedData.result === "ok") {
//         parsedData.count = parseInt(lines[4].split('= ')[1], 10);

//         // Parse headers with fallback for spacing inconsistencies
//         const headerLine = lines[5].split('=')[1]?.trim();
//         parsedData.headers = headerLine ? headerLine.split('|') : [];

//         // Parse records
//         parsedData.records = [];
//         for (let i = 6; i < lines.length; i++) {
//             const recordString = lines[i].split('= ')[1];
//             if (recordString) {
//                 const recordValues = recordString.split('|');
//                 const record = {};
//                 parsedData.headers.forEach((header, index) => {
//                     record[header] = recordValues[index] || null; // Assign null if a value is missing
//                 });
//                 parsedData.records.push(record);
//             }
//         }
//     }

//     return parsedData;
// }

// Older parser for Spacing inconsistency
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
        parsedData.records = [];
        
        if (parsedData.count > 0) {
            // Parse headers
            if (lines[5].split('=  ')[1] != null) {
                parsedData.headers = lines[5].split('=  ')[1].split('|');
            } else {
                parsedData.headers = lines[5].split('= ')[1].split('|');
            }
            
            // Parse records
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

    }
    
    return parsedData;
}