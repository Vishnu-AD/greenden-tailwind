var svg = document.getElementById("svg")
var sideBar = document.getElementById("side-bar")
var closeNav = document.getElementById("close-nav")

svg.addEventListener("click", function () {
    sideBar.style.right = 0
})

closeNav.addEventListener("click", function () {
    sideBar.style.right = "-50%"
})

 var search = document.getElementById("search")
    var productContainer = document.getElementById("product-container")
    var prodctList = productContainer.querySelectorAll("div")

    search.addEventListener("keyup", function (event) {
        var enteredValue = event.target.value.toUpperCase()

        for (count = 0; count < prodctList.length; count++) {
            var productname = prodctList[count].querySelector("h1").textContent
            if (productname.toUpperCase().indexOf(enteredValue) < 0) {
                prodctList[count].style.display = "none"
            }
            else {
                prodctList[count].style.display = "block"
            }
        }
    })

