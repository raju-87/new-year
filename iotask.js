const fs=require("fs");
function filecallbcak(err,contents){
    console.log(contents);
}
const contents=fs.readFile("a.txt","utf-8",filecallbcak);
let s=0;
for(let i=0;i<100;i++){
    s+=i;
}
console.log(s)