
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
  const newObj = { ...obj };
  fields.forEach(field => {
      delete newObj[field];
  });
  return newObj;
}

// Function to exclude fields from an array of objects
export function excludeFieldsFromArray(arr, fields) {
  return arr.map(obj => excludeFields(obj, fields));
}