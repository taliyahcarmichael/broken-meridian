importScripts('/leteria-source.js','/leteria-terrain.js','/leteria-survey.js?v=zoom-worker');
const renderTile=prepareLeteria(true);
self.onmessage=({data:{i,j}})=>{
 const tile=renderTile(i,j).transferToImageBitmap();
 self.postMessage({i,j,tile},[tile])
};
