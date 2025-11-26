var ab = [];
var a = [0,2,3,4,5,9,7,8,10];
var g = "";
for (let i = 1; i <= 10; i++) {
      g+= i+ "\n";
}
alert(g);



var c = prompt("Enter a number to show its multiplication table")
var d = prompt("Enter lenght multiplication table")

var e = ""; 

for (let i = 1; i <= d; i++) {
    e +=c + " x " + i + " = " + (c * i) + "\n";

}
alert(e)

var f = ["Apple", "Mango", "Banana", "Strawberry"];
var k = ""; 
var h = "Element at index ";

for (let j = 0; j < f.length; j++) {
    k += h + j + " is " + f[j] + "\n";
}
alert(k);

var Counting = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
var Countin = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
var z = "";
alert("Counting"+Counting)
Counting.sort(function(a,b){return b-a}); 
alert("Reverse Counting: " + Counting);

for (let l = 0; l < Countin.length; l++) {
    if (Countin[l] % 2 === 0) {
        z += "Even Number: " + Countin[l] + "\n";
    }
}
alert(z);

var y ="";
for (let l = 0; l < Countin.length; l++) {
    if (Countin[l] % 2 === 1) {
        y += "Odd Number: " + Countin[l] + "\n";
    }
}
alert(y);

var h ="";
for (let l = 0; l < Countin.length; l++) {
    if (Countin[l] % 2 === 0) {
        h += "Series: " + Countin[l]+"k"+ "\n";
    }
}
alert(h);

var A = ["cake", "apple pie", "cookie", "chips", "patties"];
var B = prompt("Which item do you want to search?");
var K = "";
var found = false;

for (let J = 0; J < A.length; J++) {
    if (A[J] === B.toLowerCase()) {  
        K = B + " is found in the list at index " + J;
        found = true;
        break; 
    }
}

if (!found) {
    K = B + " is NOT found in the list!";
}

alert(K);

var H = [24, 53, 78, 91, 12];
var T = H[0];

var H = [24, 53, 78, 91, 12];
var T = H[0];

for (var i = 1; i < H.length; i++) {
    if (H[i] > T) {
        T = H[i];
    }
}

alert("The Biggest Number in the array: " + T);


for (var i = 1; i < H.length; i++) {
    if (H[i] < T) {
        T = H[i];
    }
}

alert("The Smolest Number in the array: " + T);


var M = ""; 
for (var i = 5; i <= 100; i += 5) {
    M += i + "\n";
}

alert(M);









