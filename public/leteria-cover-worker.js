importScripts('/leteria-source.js','/leteria-terrain.js','/leteria-survey.js?v=survey-symbols');
const renderTile=prepareLeteria(true);
self.onmessage=({data:{i,j,level}})=>{
 const tile=renderTile(i,j,level).transferToImageBitmap();
 self.postMessage({i,j,level,tile},[tile])
};
