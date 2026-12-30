// q1
let studentNames=[];

// q2
let studentNamesObj=new Array();

// q3
let studentNamesObj2=["ali","sara","sami","hamza"];

// q4
let studentNamesArray=[1,2,3,4,5];

// q5
let studentNamesFixed=["True","False"];

// q6
let studentNamesLength=["sami",1,"True"];

// q7
let educationQualifications=["SSC","HSC","BCS","BS","BCOM","MS","M.Phil","Phd"];

document.write("<h2>Qulaifications</h2>");
document.write("1) "+educationQualifications[0]+"<br>");
document.write("2) "+educationQualifications[1]+"<br>");
document.write("3) "+educationQualifications[2]+"<br>");
document.write("4) "+educationQualifications[3]+"<br>");
document.write("5) "+educationQualifications[4]+"<br>");
document.write("6) "+educationQualifications[5]+"<br>");
document.write("7) "+educationQualifications[6]+"<br>");
document.write("8) "+educationQualifications[7]+"<br>");

// q8)
let studentName=["Michael","John","Tony"];

let scoreOfStudent=[200,300,400];

let totalMarks=500;

let i;

for (i=0; i<3; i++){
    let percentageOfStudent=scoreOfStudent[i]/totalMarks*100;
    console.log("Score of "+ studentName[i] + " is " + "percentage " +percentageOfStudent);
}

// q9)
 
let color=["red","yellow","green","blue"];
document.write(color);

// a
let user=prompt("what color do you want");
color.unshift(user);
document.write(color);

// b
let user1=prompt("what color do you want");
color.push(user);
document.write(color);

// c
let user2=prompt("what color do you want");
let user3=prompt("what color do you want");
color.unshift(user);
document.write(color);

// d
color.shift(user);
document.write(color);

// e
color.pop(user);
document.write(color);

// f
let userIndexOfColor=Number(prompt("which color do you want to add tell index"));
let user4=prompt("what color do you want");

color.splice(userIndexOfColor,0,user4);

// g
let userIndexOfColor1=Number(prompt("which color do you want to add tell index"));
let user5=prompt("what color do you want");

color.splice(userIndexOfColor1,user5);


// q10
let studentScore=[320,230,480,120];
document.write("Scores of Students : " + studentScore + "<br>");
let orderedScoresOfStudents=studentScore.sort();
document.write("Ordered  Scores of Students : " + orderedScoresOfStudents);

// q11
let city=["Karachi","Lahore","Islamabad","Quetta","Peshawar"];
document.write("Cities list: "+ city + "<br>");
let selectedCity=city.splice(2,2);
document.write("Selected cities list: " + selectedCity+"<br>");

// q12
let arr=["This","is","my","cat"];
document.write("Array"+arr+"<br>");

let string=arr.join(" ");
document.write("String"+string);

// q13
let devices=[];
devices.push("keyboard");
devices.push("mouse");
devices.push("printer");
devices.push("monitor");

document.write("devices"+"<br>"+devices+"<br>");

document.write("Out: "+"<br>"+devices.shift()+"<br>");
document.write("Out: "+"<br>"+devices.shift()+"<br>");
document.write("Out: "+"<br>"+devices.shift()+"<br>");
document.write("Out: "+"<br>"+devices.shift()+"<br>");

// q14
let devices=[];
devices.push("keyboard");
devices.push("mouse");
devices.push("printer");
devices.push("monitor");

document.write("devices"+"<br>"+devices+"<br>");

document.write("Out: "+"<br>"+devices.pop()+"<br>");
document.write("Out: "+"<br>"+devices.pop()+"<br>");
document.write("Out: "+"<br>"+devices.pop()+"<br>");
document.write("Out: "+"<br>"+devices.pop()+"<br>");

// q15
let phoneManufacturers=["Apple","Samsung","Motorola","Nokia","Sony","Haier"];

document.write("<select>");
document.write("<option>"+phoneManufacturers[0] +"</option>");
document.write("<option>"+phoneManufacturers[1] +"</option>");
document.write("<option>"+phoneManufacturers[2] +"</option>");
document.write("<option>"+phoneManufacturers[3] +"</option>");
document.write("<option>"+phoneManufacturers[4] +"</option>");
document.write("<option>"+phoneManufacturers[5] +"</option>");
document.write("</select>");
