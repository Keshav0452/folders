


const http = require('http');
const server = http.createServer((req,res)=>{
    console.log(req);
    res.end("hello world");
})

server.listen(5000,()=>{
    console.log("hi How are you");
})


// const fs = require("fs");

// const data = "I am writing data in a newFile";

// fs.writeFile('./myfolder/myfile.txt', data,  {flag: 'a'} ,(err)=>{
//     if(err){
//         console.log("failed");
//     }
//     else{
//         console.log("Done!");
//     }
// })

// fs.readFile('./myFolder/myFile.txt', {encoding: 'utf-8'}, (err, data) => {
//     if(err){
//         console.log(err);
//         return;
//     } else {
//         console.log('File read successfully! Here is the data');
//         console.log(data);
//     }
// })

// fs.unlink('./myfolder/myfile.txt', (err)=>{
//     if(err){
//         console.log("error");
//     }
//     else{
//         console.log("done");
//     }
// })

// fs.mkdir("./myfolder",(err)=>{
//     if(err){
//         console.log("there is an error");
//     }
//     else{
//         console.log("program completed");
//     }

// })
