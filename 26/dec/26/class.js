const fs=require("fs");
// function filesyncPromisified(filepath,encoding){
//     return new Promise((resolve,reject) =>{
//         fs.readFile(filepath,encoding,(err,data)=>{
//             if(err){
//                 reject(err)
//             }
//             else{
//                 resolve(data);
//             }
//         })
//     })
// }
// function callback(data){
//     console.log(data)
// }
// function callbaccker(err){
//     console.log("there is an error in reading this file")
// }

// filesyncPromisified("a12.txt","utf-8") .then(callback) .catch(callbaccker)








// writing promisified readfile 
function promisifiedreadFile(filepath,encoding){
    return new Promise(function(resolve,reject) {
        fs.readFile(filepath,encoding,function(err,data){
            if(err){
                reject(err);
            }
            else{
                resolve(data);
            }
        })
    })
}


promisifiedreadFile("a.txt","utf-8").then(function(data){
    console.log(data)
}).catch(function(err){
    console.log(err);
})




// writing promisified settimeout function
function settimeoutpromisified(delay){
    return new Promise(function(resolve,reject){
        setTimeout(function(){
            resolve()
        },delay)
    })
}

settimeoutpromisified(1000).then(function(){
    console.log("this is printed after one seecond")
})


setTimeout(1000)