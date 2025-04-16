export default function accountParser(inputData) {
 
    /**
     * Transform function to handle shared and unique values
     * @param {Object} data - Input JSON object
     * @param {string[]} sharedFields - Fields that need splitting into arrays
     */
    const transformData = (data, sharedFields = []) => {
      const transformed = {};
  
      for (const [key, value] of Object.entries(data)) {
        // Check if the field is shared (delimited by "|")
        if ( value != null && (typeof value) != "object" && value.includes("|")) {
          const valuesArray = value.split("|").filter((v) => v); // Split and remove empty entries
          if (sharedFields.includes(key)) {
            // Keep as array for shared fields
            transformed[key] = valuesArray;
          } else {
            // Use the first value for non-shared fields
            transformed[key] = valuesArray[0];
          }
        } else {
          // Directly assign non-shared values
          transformed[key] = value;
        }
      }
  
      return transformed;
    };
  
    // Define which fields should retain arrays
    const sharedFields = ["client_mac", "sharing_index"];
  
    // Transform the data
    const transformedData = transformData(inputData, sharedFields);

    try {
      if (transformedData.description) {
        let parsed = JSON.parse(transformedData.description);
        transformedData.description = parsed.description;
        transformedData.phone = parsed.phone;
        transformedData.password = parsed.password;
      }
    } catch (error) {
      console.log(error);
      transformedData.phone = null;
      transformedData.password = null;
    }

    return transformedData;
  }
  