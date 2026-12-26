function isleg(user){
    if(user.age>=18){
        console.log(user.name+"is eligible to vote");
    }
    else{
        console.log(user.name+"is not eligible to vote");
    }
}
let user1={
    name:"raju",
    age:21,
    gender:"m"
};
isleg(user1)