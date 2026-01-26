import { io } from "socket.io-client";

let socketIO = null;

if (socketIO === null) {
  const socketUrl = process.env.VUE_APP_SOCKET_ENDPOINT || "localhost:3000";
  socketIO = io(socketUrl);
}

export default socketIO;
