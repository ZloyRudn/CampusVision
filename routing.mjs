export function shortestPath(nodes,edges,start,end,stepFree=false){
const dist=new Map(nodes.map(n=>[n.id,Infinity])),prev=new Map(),remaining=new Set(dist.keys());
if(!remaining.has(start)||!remaining.has(end))return null;
dist.set(start,0);
while(remaining.size){let u=[...remaining].reduce((a,b)=>dist.get(a)<=dist.get(b)?a:b);if(!Number.isFinite(dist.get(u)))break;remaining.delete(u);if(u===end)break;
for(const [a,b,w,kind] of edges){if(stepFree&&kind==='stairs')continue;let v=a===u?b:b===u?a:null;if(v===null||!remaining.has(v))continue;let d=dist.get(u)+w;if(d<dist.get(v)){dist.set(v,d);prev.set(v,u)}}}
if(!Number.isFinite(dist.get(end)))return null;let path=[end];while(path[0]!==start)path.unshift(prev.get(path[0]));return {path,distance:dist.get(end)}}
