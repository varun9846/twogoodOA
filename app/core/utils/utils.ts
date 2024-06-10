import { HttpStatusCode } from "axios";
import { array } from "zod";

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

export function keyValueToUrlParams(params) {
  if (params && (typeof params) == "object") {
    return Object.keys(params)
    .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
    .join('&');
  }
  return null;
}