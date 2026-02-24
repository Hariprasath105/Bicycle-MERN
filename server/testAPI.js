const http = require('http');
const fs = require('fs');

// Options for the HTTP request
const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/products',
  method: 'GET',
  headers: {
    'Content-Type': 'application/json'
  }
};

console.log('Testing API endpoint: http://localhost:5000/api/products');

// Make the request
const req = http.request(options, (res) => {
  console.log(`Status Code: ${res.statusCode}`);
  console.log(`Headers: ${JSON.stringify(res.headers)}`);
  
  let data = '';
  
  // A chunk of data has been received
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  // The whole response has been received
  res.on('end', () => {
    console.log('Response received');
    
    try {
      const parsedData = JSON.parse(data);
      console.log(`Received ${parsedData.length} products`);
      
      if (parsedData.length > 0) {
        console.log('\nFirst product:');
        console.log(`- Name: ${parsedData[0].name}`);
        console.log(`- Price: $${parsedData[0].price}`);
        console.log(`- Category: ${parsedData[0].category}`);
      } else {
        console.log('No products returned from API');
      }
      
      // Save the response to a file
      fs.writeFileSync('api_response.json', JSON.stringify(parsedData, null, 2));
      console.log('Response saved to api_response.json');
    } catch (error) {
      console.error('Error parsing JSON response:', error);
      console.log('Raw response:', data);
      fs.writeFileSync('api_response_raw.txt', data);
    }
  });
});

// Handle errors
req.on('error', (error) => {
  console.error(`Error making request: ${error.message}`);
});

// End the request
req.end();