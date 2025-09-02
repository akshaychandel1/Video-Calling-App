import React from "react";
import { useParams } from "react-router-dom";
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';


const RoomPage = () => {
   const {roomId} = useParams();

    let myMeeting = async (element) => {
     // generate Kit Token
      const appID = 1302908154;
      const serverSecret = "8b2ea7d0c3980f21c39f7d64702eb493";
      const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
         appID,
         serverSecret,
         roomId,
         Date.now().toString(),
         "Enter Your Name"
      )
   const zc = ZegoUIKitPrebuilt.create(kitToken);
   // To start A Call
   zc.joinRoom({
      container: element,
      sharedLinks:[{
         name:'Copy Meetings Link',
         url:`https://video-calling-akshay.vercel.app/room/${roomId}`,
      }],
      scenario: {
          mode: ZegoUIKitPrebuilt.OneONoneCall, // To implement 1-on-1 calls, modify the parameter here to [ZegoUIKitPrebuilt.OneONoneCall].
        },
      showScreenSharingButton : true,  
   })
}
   return(
     <>
        <div>
         <div ref={myMeeting}/>
        </div>
     </>
     )
}

export default RoomPage;
