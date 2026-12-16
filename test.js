import assert from 'node:assert/strict'
import handler from './api/studio.js'
import http from 'node:http'
Object.assign(process.env,{APP_ORIGIN:'http://127.0.0.1:3030',STUDIO_PASSWORD:'temporary-password',SESSION_SECRET:'x'.repeat(36),OPENAI_API_KEY:'test'})
const server=http.createServer(handler)
await new Promise(r=>server.listen(0,'127.0.0.1',r))
let jar='',native=fetch
global.fetch=async(url,opts)=>{
 assert.equal(url,'https://api.openai.com/v1/responses')
 let payload=JSON.parse(opts.body)
 assert.equal(payload.store,false)
 let f=Object.fromEntries(payload.text.format.schema.required.map(x=>[x,'Example']))
 return Response.json({status:'completed',output:[{content:[{type:'output_text',text:JSON.stringify(f)}]}]})
}
async function request(action,body={},origin=process.env.APP_ORIGIN){
 let r=await native('http://127.0.0.1:'+server.address().port+'/api/studio',{method:'POST',headers:{origin,'content-type':'application/json',cookie:jar},body:JSON.stringify({action,...body})})
 if(r.headers.getSetCookie().length)jar=r.headers.getSetCookie().map(c=>c.split(';')[0]).join('; ')
 return [r.status,await r.json()]
}
try{
 assert.equal((await request('status'))[0],401)
 assert.equal((await request('login',{password:'bad'}))[0],401)
 assert.equal((await request('login',{password:process.env.STUDIO_PASSWORD}))[0],200)
 assert.equal((await request('status',{},'https://other.example'))[0],403)
 assert.equal((await request('copy',{brief:'test'}))[1].fields.Headline,'Example')
 assert.equal((await request('models'))[0],401)
 await request('logout');assert.equal((await request('copy'))[0],401)
 console.log('HTTP tests passed. Provider calls mocked.')
}finally{server.close();global.fetch=native}
