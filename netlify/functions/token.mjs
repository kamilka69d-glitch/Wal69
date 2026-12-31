import {AccessToken} from 'livekit-server-sdk';
export default async (req)=>{
if(req.method!=='POST')return Response.json({error:'POST only'},{status:405});
try{const {room,host}=await req.json();if(!/^[a-zA-Z0-9_-]{8,64}$/.test(room))throw Error('Nieprawidłowy kod');
const {LIVEKIT_URL,LIVEKIT_API_KEY,LIVEKIT_API_SECRET,HOST_PASSWORD}=process.env;
if(!LIVEKIT_URL||!LIVEKIT_API_KEY||!LIVEKIT_API_SECRET||!HOST_PASSWORD)throw Error('Brak konfiguracji serwera');
const owner=host===HOST_PASSWORD;const t=new AccessToken(LIVEKIT_API_KEY,LIVEKIT_API_SECRET,{identity:crypto.randomUUID(),metadata:JSON.stringify({owner}),ttl:'2h'});
t.addGrant({roomJoin:true,room,canPublish:true,canSubscribe:true,canPublishData:true});
return Response.json({url:LIVEKIT_URL,token:await t.toJwt(),owner});
}catch(e){return Response.json({error:e.message},{status:400});}
};