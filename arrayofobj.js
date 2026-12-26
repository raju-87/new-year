function iselig(user){
    if(user.age>=18&&user.gen=="m"){
        console.log(user);
    }
   
}
//array of objects 
var user=[{
    name:"raj",
    age:21,
    gen:"m"
},{
    name:"ramani",
    age:27,
    gen:"f"
},{
    name:"raj",
    age:21,
    gen:"m"
},{
    name:"ram",
    age:21,
    gen:"m"
},{
    name:"rohini",
    age:21,
    gen:"f"
}]
for(let i=0;i<user.length;i++){
    iselig(user[i]);
}