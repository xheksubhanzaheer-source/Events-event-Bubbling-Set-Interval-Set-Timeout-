let button = document.getElementById("btn")

//    --->List of all mouse events
// https://developer.mozilla.org/en-US/docs/Web/API/Element#mouse_events


// button.addEventListener("mouseenter", ()=>{
//     // alert("I was clicked. Yayy!!   ")
//     document.querySelector(".box").innerHTML = "<b> Yay you were clicked</b> Enjoy your clicke!" 
// })

// --->Rightclick
button.addEventListener("contextmenu", ()=>{
    alert("Right Click Please")
})

button.addEventListener("contextmenu", ()=>{
    console.log(e)
})