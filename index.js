var motto = document.getElementById("motto");
motto.innerHTML = "Learning <strong>JavaScript</strong> is <h3>fun!</h3>";

// motto.style.color = "blue";

//se pot scrie in console si vedea modificarile
// motto.style.display = 'none'
// motto.style.display = 'block'

// motto.style.size ='100px'

// motto.onclick = function(){
//     console.warn("Motto clicked!");

//     motto.style.color = "blue";
// }

// motto.onclick = function(){
//     var h2 = document.getElementsByTagName("h2")
//     // console.info(h2)
//     h2[0].style.color = "green";
// }

//schelet functie care se executa la click
// motto.addEventListener("click", function(){})

//warn apare cu triunghi in consola pt vizualizare
motto.addEventListener("click", function(){
    console.info("Motto clicked!");
    motto.style.color = "blue";
})

motto.addEventListener("click", function(){
    var h2 = document.getElementsByTagName("h2")
    h2[0].style.color = "green";
})