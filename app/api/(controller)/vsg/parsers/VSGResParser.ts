export default function parseResponse(response) {
    // Split the input text into lines
    const lines = response.split('\n');

    // Initialize an empty object to hold the key-value pairs
    const result = {};

    // Iterate through each line
    lines.forEach(line => {
        // Split the line into key and value
        const [key, value] = line.split('=').map(part => part.trim());

        // Check if both key and value are present
        if (key && value !== undefined) {
            // Store the key-value pair in the result object
            result[key] = value;
        }
    });

    return result;
}