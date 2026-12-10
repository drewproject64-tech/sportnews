// Legacy web service: intentionally does not contact Telegram or poll updates.
import {createServer} from 'node:http';
const port=Number(process.env.PORT||3000);
createServer((req,res)=>{res.setHeader('Content-Type','application/json');res.statusCode=req.url==='/api/health'||req.url==='/'?200:404;res.end(JSON.stringify({ok:res.statusCode===200,mode:'static-frontend',miniApp:'https://sportpulse-qofj.netlify.app',bot:'separate-worker'}));}).listen(port,()=>console.log('SportPulse compatibility health server listening'));
