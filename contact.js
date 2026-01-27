var svg = document.getElementById("svg")
var sideBar = document.getElementById("side-bar")
var closeNav = document.getElementById("close-nav")


svg.addEventListener("click", function(){
    sideBar.style.right = 0
})

closeNav.addEventListener("click",function(){
    sideBar.style.right = "-50%"
})