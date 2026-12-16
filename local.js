import http from 'node:http'
import fs from 'node:fs'
import {randomBytes} from 'node:crypto'
import handler from './api/studio.js'
if(fs.existsSync('.env.local'))process.loadEnvFile('.env.local')
if(!process.env.STUDIO_PASSWORD||!process.env.SESSION_SECRET){
 if(fs.existsSync('.env.local'))throw Error('Finish .env.local using .env.example')
 fs.writeFileSync('.env.local','SESSION_SECRET='+randomBytes(32).toString('hex')+'\nSTUDIO_PASSWORD='+randomBytes(16).toString('hex')+'\nOPENAI_API_KEY=\n',{mode:0o600,flag:'wx'})
 process.loadEnvFile('.env.local')
}
process.env.APP_ORIGIN='http://127.0.0.1:3030'
http.createServer(async(req,res)=>{
 if(req.headers.host!=='127.0.0.1:3030'){res.writeHead(403);return res.end()}
 if(req.url.split('?')[0]==='/api/studio')return handler(req,res)
 if(req.url.split('?')[0]!=='/'){res.writeHead(404);return res.end()}
 res.setHeader('Content-Type','text/html;charset=utf-8');res.end(fs.readFileSync('index.html'))
}).listen(3030,'127.0.0.1',()=>console.log('Open http://127.0.0.1:3030 • Staff password in .env.local'))
