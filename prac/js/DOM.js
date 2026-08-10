// alert('Connected')

//changing the text by click
document
  .getElementById("changeTextButton")
  .addEventListener("click", function () {
    let paragraph = document.getElementById("myParagraph");
    paragraph.textContent = "the paragraph is changed";
  });

// changing the bgc by click
document
  .getElementById("highlightFirstCity")
  .addEventListener("click", function () {
    let list = document.getElementById("citiesList");
    list.firstElementChild.classList.add("highlight");
  });

//changing the text and color and styles properties
document.getElementById("changeOrder").addEventListener("click", function () {
  let coffee = document.getElementById("coffeeType");
  coffee.textContent = "Espresso";
  coffee.style.backgroundColor = "red";
  coffeeType.style.padding = "10px";
});
// adding the list items
document.getElementById("addNewItem").addEventListener("click",function() {
    let newItem = document.createElement('li')
    newItem.textContent = "Eggs"
    document.getElementById("shoppingList").appendChild(newItem)
});

//removing the dom element or list element

document.getElementById("removeLastTask").addEventListener("click",function (){
   let task = document.getElementById("taskList");
    task.lastElementChild.remove()
});

// event handling in dom 
document.getElementById("clickMeButton").addEventListener("mouseover",function (){
    alert('beti')
});


document.getElementById("teaList").addEventListener("click",function(event){
    console.log(event.target)
    if (event.target && event.target.matches(".teaItem")) {
      alert("You Selected:" + event.target.textContent);
    }
});

//form handling
document.getElementById("feedbackForm").addEventListener("submit", function (event){
    event.preventDefault();
    let feedback = document.getElementById("feedbackInput").value;
    // console.log(feedback)
    document.getElementById("feedbackDisplay").textContent = `feedback is: ${feedback}`;
});


document.addEventListener('DOMContentLoaded',function(){
    document.getElementById("domStatus").textContent = "DOM fully loaded"
})


document.getElementById("toggleHighlight").addEventListener("click",function () {
    let descriptionText = document.getElementById("descriptionText");
    descriptionText.classList.add('highlight')
});