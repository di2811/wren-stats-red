const VIDEOS = [
  {id:'zepHPnUDROE',name:'TỪNG QUEN',group:'Wren Evans'},
  {id:'3K6PRfAp6O4',name:'CỨU LẤY ÂM NHẠC',group:'Wren Evans'},
  {id:'faSVTByG0LQ',name:'THÍCH EM HƠI NHIỀU',group:'Wren Evans'},
  {id:'ZQsXySoECfo',name:'IDNAT',group:'Tinh Hà Say Hi'},
  {id:'8-bKjcADU18',name:'MVP',group:'Tinh Hà Say Hi'},
  {id:'Rb3hfEPyJxQ',name:'SECRET',group:'Tinh Hà Say Hi'},
  {id:'wnwwK_FCWAM',name:'5 THÁNG',group:'Tinh Hà Say Hi'},
  {id:'naJuM53JNYQ',name:'BỨC TRANH THÁNG SÁU',group:'Tinh Hà Say Hi'},
  {id:'D_iw2ttWV3E',name:'YEU',group:'Tinh Hà Say Hi'}
];
const response=(status, body, cache=false)=>new Response(JSON.stringify(body),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':cache?'public, max-age=0, s-maxage=1800, stale-while-revalidate=300':'no-store','access-control-allow-origin':'*'}});
export default async function handler(){
  const apiKey=process.env.YOUTUBE_API_KEY;
  if(!apiKey) return response(503,{ok:false,error:'Chưa cấu hình YOUTUBE_API_KEY trong Netlify Environment Variables.'});
  try{
    const params=new URLSearchParams({part:'snippet,statistics',id:VIDEOS.map(v=>v.id).join(','),key:apiKey,maxResults:'50'});
    const r=await fetch('https://www.googleapis.com/youtube/v3/videos?'+params,{signal:AbortSignal.timeout(15000)});
    const result=await r.json();
    if(!r.ok)return response(r.status===403?502:502,{ok:false,error:result.error?.message||'YouTube API từ chối yêu cầu.'});
    const indexed=new Map((result.items||[]).map(v=>[v.id,v]));
    const videos=VIDEOS.map(v=>{const got=indexed.get(v.id); return {...v,title:got?.snippet?.title||v.name,channel:got?.snippet?.channelTitle||null,views:got?.statistics?.viewCount!=null?Number(got.statistics.viewCount):null,likes:got?.statistics?.likeCount!=null?Number(got.statistics.likeCount):null,available:!!got};});
    return response(200,{ok:true,updatedAt:new Date().toISOString(),videos},true);
  }catch(err){return response(502,{ok:false,error:'Không kết nối được YouTube: '+err.message});}
}
export const config={path:'/api/youtube'};
