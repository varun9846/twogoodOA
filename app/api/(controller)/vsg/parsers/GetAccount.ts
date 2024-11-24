import GetAccount from "../Types/GetAccountType";

export default function parseResponse(response): GetAccount {
    const result = {};
    const lines = response.trim().split("\n"); // Split the response into lines
  
    lines.forEach((line) => {
      const [key, ...valueParts] = line.split("=");
      const trimmedKey = key.trim(); // Key before the '='
      const trimmedValue = valueParts.join("=").trim(); // Value after the '='
  
      // Add the key-value pair to the result object
      result[trimmedKey] = trimmedValue || null; // Set null if value is empty
    });
  
    return result as GetAccount;
  }