let numbers=[20,24,28,90];
let result=numbers.map((num)=>{
    return num*2
});
console.log(result);
let n=[4,6,8,10];
let r=n.filter((num)=>{
    return num<=12;
});
console.log(r);
let nu=[3,7,11,14];
let res=nu.slice(1,3);
console.log(res);
let c=["red","green","pink","black"];
c.splice(2,2);
console.log(c);
let names=["Pardhu","santhi","raju","dikshitha"];
console.log(names.includes("sunny","lucky"));
let text="family";
console.log(text.charAt(3))
let t="family";
console.log(t.charCodeAt(0))
let tex="family";
console.log(tex.indexOf("e"))
let te="Hey family";
console.log(te.replace("hey","hello"))
let i="           family";
console.log(i.trim())
let std={
    name:"Dikshitha",
    class:"bsc",
    batch:"2027"
};
console.log(Object.keys(std));
let st={
    name:"Dikshitha",
    class:"bsc"
};
console.log(Object.values(st));
let stud={
    name:"Dikshitha",
    class:"bsc"
};
console.log(Object.entries(stud));
let stude={
    name:"Dikshitha",
    class:"bsc"
};
console.log(stude.hasOwnProperty("class"));
let studen={
    name:"Dikshitha",
    class:"bsc"
};
let resul=Object.assign({},studen)
console.log(result)
const add=(a,b)=>{
    return a+b;
}
console.log(add(4,5))