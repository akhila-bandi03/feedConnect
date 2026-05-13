const https = require('https');
https.get('https://feedconnect-foodonation.vercel.app/', (resp) => {
  let data = '';
  resp.on('data', (chunk) => { data += chunk; });
  resp.on('end', () => {
    console.log(data.includes('google-site-verification'));
  });
}).on("error", (err) => {
  console.log("Error: " + err.message);
});
