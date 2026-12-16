import fs from 'node:fs'
import {randomBytes} from 'node:crypto'
fs.writeFileSync('.env.local','SESSION_SECRET='+randomBytes(32).toString('hex')+'\nSTUDIO_PASSWORD='+randomBytes(16).toString('hex')+'\nOPENAI_API_KEY=\nMAX_CREDITS=100\n',{flag:'wx',mode:0o600})
