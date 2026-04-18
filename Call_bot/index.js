require('dotenv').config();

const twilio = require('twilio');
const client = twilio(
    process.env.TWILIO_ACCOUNT_SID, 
    process.env.TWILIO_AUTH_TOKEN
); 

async function makeCall() {
    try {
        const call = await client.calls.create({
            url: 'http://demo.twilio.com/docs/voice.xml',
            method: 'POST',
            to: process.env.TWILIO_PHONE_NUMBER,
            from: process.env.PHONE_NUMBER 
        });
        console.log('Call initiated:', call.sid);
    } catch (error) {
        console.error('Error making call:', error);
    }
}

makeCall();
