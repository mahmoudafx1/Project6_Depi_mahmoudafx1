// DOM >> Document Object Model اقدر امسك أي عنصر في الصفحة

// document

//console.log(document.body);
// document.body.style.backgroundColor = "red";
/* 
document.body.innerHTML = "<h1>Hello from JS</h1>";

document.body.append("Hello from JS");

console.log(document.head);
console.log(document.all);
var x = document.all;
x[7].style.color = "red";
document.all[7].style.color = "blue";


document.title="depi:";
*/

/*var x = document.links;
for (var i = 0; i < x.length; i++) {
  x[i].style.color = "red";
}*/

//document.getElementById("demo").style.color = "red";

//var x = getElementsByClassName("demo");

//console.log(x);

/*var x = document.getElementsByClassName("demo");
x[0].style.color = "red";*/

/*var x = document.getElementsByTagName("h2");
console.log(x); */

//===========================================

/*var x = document.querySelector(".demo");
x.style.color = "red"; */

/*var x = document.querySelectorAll("nav a");
console.log(x);

var x = document.querySelector(".demo");
var y = x.parentElement.parentNode.parentElement;
y.style.backgroundColor = "red";

var x = document.querySelectorAll(".demo");
console.log(x.children);*/
//===========================================

/*document.querySelector("#demo").onclick = function () {
  console.log("Hello from JS");
} */

/*document.querySelector("#demo").onclick= getValue);

function getValue(event) {
  event.target.style.color = "red";
  event.target.innerHTML = "HTTI";
  event.preventDefault(); // return false
}

getValue();*/

//<h4 id='mouse' class='lion' >Hello World</h4>

//var newDiv = document.createElement("h4");
//newDiv.innerHTML = "Hello World";
/*newDiv.setAttribute("id", "mouse");
newDiv.setAttribute("class", "lion"); */

//newDiv.id = "mouse";
//newDiv.className = "lion";

//document.body.append(newDiv);

//var x = document.querySelector(".ahmed");
//x.appendChild(newDiv);

//x.insertBefore(newDiv, x.children[0]);

document
  .querySelector("#form-valid")
  .addEventListener("submit", function (event) {
    var works = document.querySelector("#works").value;
    var result = document.querySelector("#result");

    if (works === "") {
      alert("Please enter your work");
      event.preventDefault();
      return;
    } else {
      var myLi = document.createElement("li");
      myLi.innerHTML = works;

      var delBtn = document.createElement("button");
      delBtn.textContent = "Delete";
      delBtn.onclick = function () {
        myLi.remove();
      };

      myLi.append(delBtn);
      result.append(myLi);

      document.querySelector("#works").value = "";
      event.preventDefault();
    }
  });

/*document.querySelector("#red").onclick = function () {
  document.querySelector("#demo").style.color = "red";
};

document.querySelector("#blue").onclick = function () {
  document.querySelector("#demo").style.color = "blue";
};

document.querySelector("#yellow").onclick = function () {
  document.querySelector("#demo").style.color = "yellow";
};
 */

document.querySelectorAll(".mouse").forEach(function (sayed) {
  sayed.onclick = function () {
    document.querySelector("#demo").style.color = sayed.dataset.color;
    document.querySelector("#demo").style.textAlign = sayed.dataset.align;
  };
});
