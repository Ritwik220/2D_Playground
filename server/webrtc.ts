

//
// // Calling the REST API TO fetch the TURN Server Credentials
// const response =
//   await fetch("https://2d-playground.metered.live/api/v1/turn/credentials?apiKey="+process.env.TURN_API);
//
// // Saving the response in the iceServers array
// const iceServers = await response.json();
const iceServers = [
    { urls: "stun:stun.l.google.com:19302" },
    {
        urls: "turn:free.expressturn.com:3478?transport=tcp",
        username: process.env.TURN_USERNAME,
        credential: process.env.VITE_TURN_PASSWORD,
    },
];


export class WebRTC {

}
