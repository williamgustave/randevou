import { spawn } from 'node:child_process';
const cmds=[['npm',['run','dev','-w','backend']],['npm',['run','dev','-w','frontend']]];
for(const [c,a] of cmds){const p=spawn(c,a,{stdio:'inherit',shell:true}); p.on('exit',code=>{if(code) process.exit(code);});}
