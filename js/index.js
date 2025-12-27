// ^ Write your JavaScript code here
document.addEventListener("DOMContentLoaded" , function(){
var darkLight = document.querySelector("html");
var body = document.querySelector("body");
var themeToggleButton = document.querySelector("#theme-toggle-button");
var sections = document.querySelectorAll("section");
var heroSection = document.querySelector("#hero-section");
var aboutSection = document.querySelector("#about");
var skillsSection = document.querySelector("#skills-section");
var portfolioSection = document.querySelector("#portfolio");
var experienceSection = document.querySelector("#experience");
var testimonialsSection = document.querySelector("#testimonials");
var statisticsSection = document.querySelector("#statistics-section");
var contactSection = document.querySelector("#contact");
var footerSection = document.querySelector("#footer");
var navLinks = document.querySelectorAll(".linksa");
var menubarToggleButton = document.querySelector("#menubar-toggle-button");
var hiddenMenuBar = document.querySelector("#hiddenMenuBar");
var menuLinks = document.querySelector("#menuLinks");
var filterButtons = document.querySelectorAll("#portfolio-filters .portfolio-filter");
var portfolioItems = document.querySelectorAll("#portfolio-grid .portfolio-item");
var testimonialsCarousel = document.querySelector("#testimonials-carousel");
var testimonialsCards = document.querySelectorAll(".testimonial-card");
var nextTestimonialBut = document.querySelector("#next-testimonial");
var prevTestimonialBut = document.querySelector("#prev-testimonial");
var carouselIndicators = document.querySelectorAll(".carousel-indicator");
var settingsToggleBut = document.querySelector("#settings-toggle");
var settingsSidebar = document.querySelector("#settings-sidebar");
var closeSettingsBut = document.querySelector("#close-settings");
var themeColorsGrid = document.querySelector("#theme-colors-grid");
var resetSettingsBut = document.querySelector("#reset-settings");
var fontOptions = document.querySelectorAll(".font-option");
var scrollToTop = document.querySelector("#scroll-to-top");




// ^1 Scrolling Section
window.addEventListener("scroll", function() {
    var cartoonaSection = "";
    for (var i = 0; i < sections.length; i++) {
    var sectionTop = sections[i].offsetTop;
    var sectionHeight = sections[i].offsetHeight;
    if (window.pageYOffset >= sectionTop - 100) {
    cartoonaSection = sections[i].getAttribute("id");
    }
    }
    for (var j = 0; j < navLinks.length; j++) {
    navLinks[j].classList.remove("active");
    if (navLinks[j].getAttribute("href") === "#" + cartoonaSection) {
    navLinks[j].classList.add("active");
    }
    }
});

// ^2 Light/Dark Mode Toggle
themeToggleButton.addEventListener("click" , function(){
    darkLight.classList.toggle("dark");
});


// ^3 Portfolio Filter Buttons
for (var i = 0; i< filterButtons.length; i++){
    filterButtons[i].addEventListener("click" , function(){
        var filterValue = this.getAttribute("data-filter");
        for (var j = 0; j < filterButtons.length; j++){
            filterButtons[j].setAttribute("aria-pressed" , "false");
            filterButtons[j].classList.remove("bg-linear-to-r", "from-primary", "to-secondary", "text-white", "hover:shadow-lg", "hover:shadow-primary/50");
            filterButtons[j].classList.add(
        "bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300",
        "hover:bg-slate-100", "dark:hover:bg-slate-700", "border", "border-slate-300", "dark:border-slate-700"
        );
        }
        this.setAttribute("aria-pressed" , "true");
        this.classList.remove(
        "bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300",
        "hover:bg-slate-100", "dark:hover:bg-slate-700", "border", "border-slate-300", "dark:border-slate-700"
        );
        this.classList.add("bg-linear-to-r", "from-primary", "to-secondary", "text-white", "hover:shadow-lg", "hover:shadow-primary/50");
        
        for (var k = 0; k< portfolioItems.length; k++){
            var itemCategories = portfolioItems[k].getAttribute("data-category");
            if (filterValue === "all"|| itemCategories === filterValue){
                portfolioItems[k].classList.remove("hidden");
                portfolioItems[k].classList.add("block");
            }else{
                portfolioItems[k].classList.add("hidden");
                portfolioItems[k].classList.remove("block");
            }
        }
    });
}


//^ 4 Testimonials Carousel
function getVisibleCards() {
    return window.innerWidth < 640 ? 1 : window.innerWidth < 1024 ? 2 : 3;
}
var currentIndex = 0;

function updateCarousel() {
    var cardWidth = testimonialsCards[0].offsetWidth; 
    var moveX = currentIndex * cardWidth;
    testimonialsCarousel.style.transform = "translateX(" + moveX + "px)";
    updateIndicators();
}

function updateIndicators() {
    for (var i = 0; i < carouselIndicators.length; i++) {
        if (i === currentIndex) {
            carouselIndicators[i].classList.add("bg-accent");
            carouselIndicators[i].classList.remove("bg-slate-400", "dark:bg-slate-600");
        } else {
            carouselIndicators[i].classList.remove("bg-accent");
            carouselIndicators[i].classList.add("bg-slate-400", "dark:bg-slate-600");
        }
    }
}

nextTestimonialBut.addEventListener("click", function() {
    var visible = getVisibleCards();
    currentIndex++;
    if(currentIndex > testimonialsCards.length - visible){
        currentIndex = 0; 
    }
    updateCarousel();
});

prevTestimonialBut.addEventListener("click", function() {
    var visible = getVisibleCards();
    currentIndex--;
    if(currentIndex < 0){
        currentIndex = testimonialsCards.length - visible; 
    }
    updateCarousel();
});

for (var i = 0; i < carouselIndicators.length; i++) {
    (function(index) {
        carouselIndicators[index].addEventListener("click", function() {
            currentIndex = index;
            updateCarousel();
        });
    })(i);
}

window.addEventListener("resize", function() {
    updateCarousel();
});

// ^5 Settings Sidebar toggle

settingsToggleBut.addEventListener("click", function (e) {
    e.stopPropagation(); 
    settingsSidebar.classList.remove("translate-x-full");
    settingsSidebar.setAttribute("aria-hidden", "false");
    
});

closeSettingsBut.addEventListener("click" , function (){
    settingsSidebar.classList.add("translate-x-full");
    settingsSidebar.setAttribute("aria-hidden", "true");
});

var activeBut = null;
defaultFont = "tajawal";
var savedFont = localStorage.getItem("selectedFont") || defaultFont;
if (savedFont){
    var savedBtn = Array.from(fontOptions).find(function(btn){
        return btn.dataset.font === savedFont;
    });
    if (savedBtn){
        savedBtn.classList.add("active" , "linksa");
        activeBut = savedBtn;
        body.classList.add("font-" + savedFont);
    } 
}
for( var i = 0 ; i < fontOptions.length ; i++ ){
    fontOptions[i].addEventListener("click" , function(){
        if (activeBut){
            activeBut.classList.remove("active" , "linksa");
        }
        this.classList.add("active" , "linksa");
        activeBut = this;
        body.classList.remove("font-alexandria" , "font-tajawal" , "font-cairo" );
        body.classList.add("font-" + this.dataset.font);
        localStorage.setItem("selectedFont" , this.dataset.font);
    });
}



var themeColors = [
    { name: "colorf", value: "var(--color-purple-400 )" },
    { name: "colors", value: "var(--color-red-500 )" },
    { name: "colorth", value: "var(--color-emerald-600)" },
    { name: "colorfth", value: "var(--color-blue-400)" },
    { name: "colorfif", value: "var(--color-red-400)" },
    { name: "colorsix", value: "var(--color-amber-500)" },
];
for (var i = 0; i < themeColors.length; i++) {
    themeColorsGrid.innerHTML += `
    <button
        class="theme-color w-14 h-14 rounded-full border-2 border-transparent hover:scale-110 transition-all"
        style="background-color: ${themeColors[i].value};"
        data-color="${themeColors[i].name}"
        aria-label="لون ${themeColors[i].name}"
        type="button"
    ></button>
    `;
}
var themeColorButtons = document.querySelectorAll(".theme-color");
var savedColor = localStorage.getItem("selectedColor");
if (savedColor) {
    for (var j = 0; j < themeColors.length; j++) {
    if (themeColors[j].name === savedColor) {
        document.documentElement.style.setProperty(
        "--color-primary",
        themeColors[j].value
        );
        break;
    }
    }

    for (var i = 0; i < themeColorButtons.length; i++) {
    if (themeColorButtons[i].dataset.color === savedColor) {
        themeColorButtons[i].classList.add("ring-4", "ring-primary");
    } else {
        themeColorButtons[i].classList.remove("ring-4", "ring-primary");
    }
    }
}

for (var i = 0; i < themeColorButtons.length; i++) {
    themeColorButtons[i].addEventListener("click", function () {
    var selectedColor = this.getAttribute("data-color");
    for (var j = 0; j < themeColors.length; j++) {
        if (themeColors[j].name === selectedColor) {
        document.documentElement.style.setProperty(
        "--color-primary",
        themeColors[j].value
        );
        break;
        }
    }
    
    for (var k = 0; k < themeColorButtons.length; k++) {
    themeColorButtons[k].classList.remove("ring-4", "ring-primary");
}

this.classList.add("ring-4", "ring-primary");
localStorage.setItem("selectedColor", selectedColor);

});
}

var defaultColor = "colorf";
resetSettingsBut.addEventListener("click" , function(){
    localStorage.removeItem("selectedColor");
    for (var i = 0 ; i <themeColors.length ; i++ ){
        if (themeColors[i].name ===defaultColor){
            document.documentElement.style.setProperty(
                "--color-primary",
                themeColors[i].value
            );
            break;
        }
    }
    for (var j = 0; j < themeColorButtons.length ; j++ ){
        if (themeColorButtons[j].dataset.color === defaultColor){
            themeColorButtons[j].classList.add("ring-4" , "ring-primary");
        }else{
            themeColorButtons[j].classList.remove("ring-4" , "ring-primary");
        }
    }
    settingsSidebar.classList.add("translate-x-full");
});

document.addEventListener("click", function (e) {
    if (
    !settingsSidebar.contains(e.target) &&
    !settingsToggleBut.contains(e.target)
    ) {
    settingsSidebar.classList.add("translate-x-full");
    settingsSidebar.setAttribute("aria-hidden", "true");
    }
    
});

// ^6 Scroll to Top Button
window.addEventListener("scroll" , function(){
    if(window.scrollY > 300){
        scrollToTop.classList.remove("opacity-0" , "invisible");
        scrollToTop.classList.add("opacity-100" , "visible");
    }else{
        scrollToTop.classList.add("opacity-0" , "invisible");
        scrollToTop.classList.remove("opacity-100" , "visible");
    }
});
scrollToTop.addEventListener("click" , function(){
    window.scrollTo({
        top:0,
        behavior: "smooth",
    });
});

if(hiddenMenuBar){
    function checkWidthIf(){
        if (window.innerWidth < 1024){
            hiddenMenuBar.classList.remove("hidden")
        }else{
            hiddenMenuBar.classList.add("hidden")
        }
    }
    checkWidthIf();
    window.addEventListener("resize" , checkWidthIf);
};

// ^7 show Menu Bar links
menubarToggleButton.addEventListener("click" , function(){
    console.log("زرار المنيو اتضغط");
    menuLinks.classList.toggle("hidden");
    menuLinks.classList.replace("flex-row" , "flex-col");
    menuLinks.classList.add( "top-full" , "left-0" , "w-full" , "bg-white" , "dark:bg-slate-900" , "border-t" , "border-slate-200" , "dark:border-slate-800" , "py-4" , "px-8" , "shadow-md","opacity-100" , "visible");

});

});
