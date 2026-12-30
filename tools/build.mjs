import { spawnSync } from 'node:child_process'
for(const tool of ['vue','react','solid','svelte']){
  const result=spawnSync(process.execPath,['tools/'+tool+'.mjs'],{stdio:'inherit'})
  if(result.status!==0) process.exit(result.status??1)
}
