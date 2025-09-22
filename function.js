//function
//code reusability
function add(){
var a=1;
var b=1;
document.write(a+b);
console.log(a+b);

}
add();
//way2 
 const sub=() =>{
    var a=90;
    var b=90;
document.write(a-b);
console.log(a-b);
}
sub();
//ES7
const mul = (a,b) => console.log(a+b);
mul(78,90)

//document
let name="raju";
function demo(){
    let name="vamshi";
    document.write("hello, my name is $(name)");
}
document.write("hello, my name is $(name)");
demo();