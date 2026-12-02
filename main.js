// mobile side nav
function openNav(){
    document.getElementById("mySidenav").style.width = "18rem";
}
function closeNav(){
    document.getElementById("mySidenav").style.width = "0";
}

// nav color change. if document is scrolled over 150px from the top, add the class "color-change". else, remove "color-change"
window.addEventListener("scroll", function(){
    if(document.documentElement.scrollTop > 150){
        document.getElementById("nav-change").classList.add("color-change");
        document.getElementById("nav-change2").classList.add("color-change");
    } else{
        document.getElementById("nav-change").classList.remove("color-change");
        document.getElementById("nav-change2").classList.remove("color-change");
    }
});
