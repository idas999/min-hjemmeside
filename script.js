function toggleMenu(){
    let menu = document.getElementById("dropdown");
    if(menu.style.display === "block"){
        menu.style.display = "none";
    } else {
        menu.style.display = "block";
    }
}