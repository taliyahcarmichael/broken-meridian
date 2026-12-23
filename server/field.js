export class FieldRoom {
 async fetch(){return new Response('Not available',{status:404})}
}
export default {fetch(req){
 return new URL(req.url).pathname==='/health'?Response.json({service:'meridian-field'}):new Response(null,{status:404})
}}
