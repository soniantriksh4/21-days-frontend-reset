let a = 10;
let b = 20;
function add(x,y) {
    return x + y;
}
function isEven(num){
    return num % 2==0;
}
for (let i = 1;i<= 10; i++) {
    console.log(i);
}
let numbers = [1,2,3,4,5];
let sum = 0;
for (let i =0; i<numbers.length;i++) {
    sum += numbers[i];
}
console.log("sum", sum);