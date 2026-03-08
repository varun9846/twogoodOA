import { HttpStatusCode } from "axios";
import { array } from "zod";
import prettyBytes from 'pretty-bytes';
import moment from "moment-timezone";

// Function to generate a random color in hexadecimal format
export function getRandomColor() {
    // Generating random values for RGB components
    var r = Math.floor(Math.random() * 256);
    var g = Math.floor(Math.random() * 256);
    var b = Math.floor(Math.random() * 256);

    // Converting RGB to hexadecimal format
    var color = '#' + r.toString(16).padStart(2, '0') +
                        g.toString(16).padStart(2, '0') +
                        b.toString(16).padStart(2, '0');
    return color;
}

// Function to exclude fields from an object
export function excludeFields(obj, fields) {
  if (!Array.isArray(obj)) {
    const newObj = { ...obj };
    fields.forEach(field => {
        delete newObj[field];
    });
    Object.keys(newObj).forEach(key => {
      if (typeof newObj[key] === 'object' && newObj[key] !== null) {
        newObj[key] = excludeFields(newObj[key], fields);
      }
    });
    return newObj;  
  } else {
    return excludeFieldsFromArray(obj, fields);
  }
}

// Function to exclude fields from an array of objects
export function excludeFieldsFromArray(arr, fields) {
  return arr.map(obj => {
    const newObj = excludeFields(obj, fields); // Exclude fields from the current object
    return newObj;
  });
}

export class StopError extends Error {
  constructor(message) {
    super(message);
    this.name = 'StopError';
  }
}

export function formatToOptions(array, config = { valueColumn: "id", nameColumn: "name", isIdWithNameLabel: false} ) {
  if (array && Array.isArray(array) && array.length > 0) {
    return array.map(item => ({
        value: item[config.valueColumn],
        label: (
          config.isIdWithNameLabel ? 
            `${item[config.valueColumn]} ${item[config.nameColumn]}` : item[config.nameColumn]
        ),
        ...item
    }));
  }
  return [];
} 

// Extract nested property, filter falsy values, and format to options
export function formatNestedToOptions(array, nestedProperty, config = { valueColumn: "id", nameColumn: "name" ,isIdWithNameLabel: false}) {
  if (array && Array.isArray(array)) {
    return array
      .map((item: any) => item[nestedProperty])
      .filter(Boolean)
      .map((item: any) => ({
        value: item[config.valueColumn],
        label: item[config.nameColumn]
      })) || [];
  }
  return [];
}

export function keyValueToUrlParams(params) {
  if (params && (typeof params) == "object") {
    return Object.keys(params)
    .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
    .join('&');
  }
  return null;
}

export function formatDuration(seconds) {
  const duration = parseInt(seconds, 10);

  // Validate the input
  if (isNaN(duration) || duration < 0) {
    return "---";
  }

  const h = Math.floor(duration / 3600);
  const m = Math.floor((duration % 3600) / 60);
  const s = duration % 60;

  return [h, m, s]
    .map(unit => String(unit).padStart(2, '0'))
    .join(":"); // returns something like "00:40:06"
}

export function bytesToHumanReadable(sizeInBytes: any) {
  try {
    const value = Number(sizeInBytes);

    if (isNaN(value) || value < 0) {
      return "---";
    }

    return prettyBytes(value);
  } catch (error) {
    console.error("Error formatting byte size:", error);
    return "---";
  }
}

export function calculatePercentage(part, total) {
  // Type checks
  if (typeof part !== "number" || typeof total !== "number") {
    console.error("calculatePercentage Both part and total must be numbers.");
    return 0;
  }

  // Handle invalid or zero total
  if (total === 0) {
    console.error("calculatePercentage Total cannot be zero.");
    return 0;
  }

  // Handle negative or NaN values
  if (isNaN(part) || isNaN(total) || part < 0 || total < 0) {
    console.error(
      "calculatePercentage Values must be valid non-negative numbers."
    );
    return 0;
  }

  // Calculate and round to 2 decimal places
  const percentage = (part / total) * 100;
  return Math.round(percentage * 100) / 100;
}


export const formatDateTime = (
  dateString: string | null | undefined
): string => {
  if (!dateString) return "-";

  try {
    return moment(dateString)
      .tz("Asia/Muscat")
      .format("DD MMMM YYYY, hh:mm:ss A");
  } catch {
    return "-";
  }
};
