function sayHello(name){
    console.log(`Hello ${name}`);
}

function add(a,b){
    console.log(a+b);
}

module.exports = {
    sayHello : sayHello,
    add : add
};