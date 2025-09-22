let lastScrollTop = 0;
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const searchButton = searchForm.querySelector("button");
const scrollButtons = document.getElementById("scrollButtons");
const scrollIconFutbol = document.getElementById("scrollIconFutbol");


window.addEventListener("scroll", function() {
  let st = window.pageYOffset || document.documentElement.scrollTop;

  if(st < lastScrollTop && st > 100) { 
    searchInput.style.display = "none";
    searchButton.style.display = "none";
    scrollButtons.style.display = "flex";
    
    if (window.innerWidth >= 992) {
        scrollIconFutbol.classList.remove("d-none");
    }
  } 
  else {
    searchInput.style.display = "block";
    searchButton.style.display = "inline-block";
    scrollButtons.style.display = "none";

    scrollIconFutbol.classList.add("d-none");
  }

  lastScrollTop = st <= 0 ? 0 : st;
});

window.addEventListener('resize', function() {
  if (window.innerWidth < 992) {
    scrollIconFutbol.classList.add("d-none");
  }
});


