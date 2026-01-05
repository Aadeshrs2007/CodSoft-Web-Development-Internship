window.addEventListener("scroll", () => {
    const skills = document.getElementById("skills");
    const position = skills.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;

    if (position < screenHeight) {
        document.querySelector(".html").style.width = "90%";
        document.querySelector(".css").style.width = "85%";
        document.querySelector(".js").style.width = "75%";
    }
});
