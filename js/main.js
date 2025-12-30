var links = document.querySelectorAll("nav a");
var sections = document.querySelectorAll("section");
function updateActiveLink() {
  var currentId = "";
  sections.forEach(section => {
    if (scrollY >= section.offsetTop) {
      currentId = section.id;
    }
  });
  links.forEach(link => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${currentId}`
    );
  });
}
updateActiveLink();
window.addEventListener("scroll", updateActiveLink);

// Dark mode
var Mode = document.getElementById("theme-toggle-button");
    if(localStorage.getItem("made") == "dark"){
        document.documentElement.classList.add("dark");
    }else{
        document.documentElement.classList.remove("dark");
    }

Mode.addEventListener("click", () => {
    var isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("made", isDark ? "dark" : "light");
});

//setting
var settingsToggle = document.getElementById("settings-toggle");
var sidebar = document.getElementById("settings-sidebar");

settingsToggle.addEventListener("click", function () {
  sidebar.classList.toggle("translate-x-full");

  if (sidebar.classList.contains("translate-x-full")) {
    this.style.right = "0"; 
  } else {
    this.style.right = "20rem"; 
  }
  this.style.transition = "right 0.3s ease";
});

var Close = document.getElementById("close-settings")
Close.addEventListener("click" , () => {
sidebar.classList.add("translate-x-full");

  settingsToggle.style.right = "0";
  settingsToggle.style.transition = "right 0.3s ease";
})

document.addEventListener("click", (e) => {
  if (
    !sidebar.contains(e.target) &&
    !settingsToggle.contains(e.target)
  ) {
    sidebar.classList.add("translate-x-full");

    settingsToggle.style.right = "0";
    settingsToggle.style.transition = "right 0.3s ease";

    settingsToggle.setAttribute("aria-expanded", "false");
    sidebar.setAttribute("aria-hidden", "true");
  }
});

var next = document.getElementById("next-testimonial");
var prev = document.getElementById("prev-testimonial");
var test = document.getElementById("testimonials-carousel");
var width = document.querySelector(".testimonial-card").offsetWidth;

var index = 0;
next.addEventListener("click" , () => {
  index++;
  if (index == 4) {
    index = 0;
  }
  update()
});
prev.addEventListener("click" , () => {
  index--;
  if (index < 0) {
    index = 3;
  }
  update()
});
function update(){
  test.style.transform =`translateX(${width * index}px)`;
}

var tabs = document.querySelectorAll("#portfolio-filters button");
var cards = document.querySelectorAll(".portfolio-item");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    var filter = tab.getAttribute("data-filter");

    tabs.forEach(btn => {
      btn.classList.remove(
        "active",
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white"
      );
    });
    tab.classList.add(
      "active",
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white"
    );

    cards.forEach(card => {
      var category = card.getAttribute("data-category");
      card.style.transition = "opacity 0.3s, transform 0.3s";
      card.style.transform = "scale(.4)";
      card.style.opacity = "0";

      setTimeout(() => {
        card.style.display = "none";
      }, 400);

      if (filter == category || filter == "all") {
        setTimeout(() => {
          card.style.display = "block";

          setTimeout(() => {
            card.style.transition = "opacity 0.3s, transform 0.3s";
            card.style.transform = "scale(1)";
            card.style.opacity = "1";
          }, 100);

        }, 400);
      }
    });
  });
});
