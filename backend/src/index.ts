import {WebSocketServer,WebSocket} from "ws"

const wss=new WebSocketServer({port:8080})

let userCount=0;

interface User{
    socket:WebSocket,
    room:string
}
let arr:User[]=[];

// {
//     "type":"join",
//     "payload":{
//         "roomId":"red"
//     }
// }


// {
//     "type":"chat",
//     "payload":{
//         "message":" hi from post man "
//     }
// }


// there is only one socket server , but there are many sockets attaached to that server , every user that comes create a new socket in the server
wss.on("connection",(socket)=>{
    userCount=userCount+1;
    console.log("user connected # ",userCount);
    socket.on("message",(event)=>{
        // @ts-ignore
        let parsed=JSON.parse(event);
        if(parsed.type==="join"){
            arr.push({
                socket:socket,
                room:parsed.payload.roomId
            })
        }

        if(parsed.type=="chat"){
            let currentroom=null;
            for(let i=0;i<arr.length;i++){
                let x=arr[i];
                if(x?.socket == socket){
                    currentroom=x?.room;
                }
            }
            for(let i=0;i<arr.length;i++){
                let x=arr[i];
                if(x?.room==currentroom){
                    x?.socket.send(parsed.payload.message )
                }
            }
        }  
    })  

})



    // one socket reveives the mssg from a user
 
