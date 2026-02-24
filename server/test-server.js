const http = require('http');

// Test if the server is running
const testServer = () => {
  console.log('Testing server connection...');
  
  const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/',
    method: 'GET'
  };
  
  const req = http.request(options, (res) => {
    console.log(`STATUS: ${res.statusCode}`);
    console.log(`HEADERS: ${JSON.stringify(res.headers)}`);
    
    let data = '';
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      console.log('RESPONSE BODY:', data);
      console.log('Server is running and accessible');
    });
  });
  
  req.on('error', (e) => {
    console.error(`Problem with request: ${e.message}`);
    console.error('Server is not running or not accessible');
  });
  
  req.end();
};

testServer();