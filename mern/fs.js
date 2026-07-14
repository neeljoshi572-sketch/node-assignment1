const fs = require('fs');
// read
// fs.readFile('./message.txt',(err,data)=>{
//     if (err){
//         console.log(err);
//     }else{
//         console.log(data.toString());
//     }
// })

//append
// const data="\t welcome user"
// fs.appendFile('./message.txt',data,(err)=>{
//     if (err){
//         console.log(err);
//     }
// })

//delete
fs.unlink('./message.txt',(err)=>{
    if(err){
        console.log(err);
    }else{
        console.log("file deleted");
    }
})