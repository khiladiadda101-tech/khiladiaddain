// navbar toggle for mobile
const navOpenBtn = document.querySelector(".navbar-toggle-btn");
const navCloseBtn = document.querySelector(".sidemenu-toggle-btn");
const sidemenu = document.querySelector(".sidemenu");
const navBarLinks = document.querySelectorAll(".navbar-link");
const sideMenuLinks = document.querySelectorAll(".sidemenu-link");
const toggleButtonTitle = document.querySelectorAll(".toggle-btn-title");
const pop = document.querySelector(".pop-ten");
let myTimeout;
const bg = document.querySelectorAll(".navbar-link");
const button = document.querySelector("#load-more");
const allBlogs = [...document.querySelectorAll(".col-md-6")];
const apk = document.querySelectorAll(".apk-href");
const text = document.querySelector(".text");
const tg = document.querySelectorAll(".tag-link");
const nextButton = document.getElementById("next-button");
const prevButton = document.getElementById("prev-button");
const pagiNumber = document.querySelector("#pagination-numbers");
const categoryBox = document.querySelector(".category-box");
const page = document.querySelector(".page-wrapper");
const rowRight = document.querySelector(".col-lg-9");
// const pageHead = document.querySelector(".page-head");
const sec = document.querySelector(".section");

// search bar
const search = document.querySelector(".message_input");
const search_icon = document.querySelector(".icons");
search_icon?.addEventListener("click", () => {
   search_icon.classList.toggle("rotate");
   search.classList.toggle("show");
});

const blog = document.getElementsByClassName("big-meta");
const sorry = document.querySelector(".sorry");
function handleSubmit() {
   const values = search.value.toLowerCase().trim();

   document.querySelector(".pagination-conatiner").classList.add("hide");
   Object.values(blog).forEach((item) => {
      item.childNodes[3].innerText.toLowerCase().includes(values)
         ? item.parentElement.parentElement.classList.remove("hidden")
         : item.parentElement.parentElement.classList.add("hidden");
   });
   const isBelow = (i) => i.classList.contains("hidden");
   allBlogs.every(isBelow) ? (sorry.style.display = "block") : (sorry.style.display = "none");
}

function handleSearch() {
   page.style.display = "none";
   var element = document.createElement("div");
   element.appendChild(document.createTextNode("The man who mistook his wife for a hat"));

   rowRight.appendChild(element);
}
// for popup after 10sec
const device = window.navigator.userAgent.split(" ");

const myDownload = () => (pop.style.display = "block");

if (device.includes("Mac")) {
   apk.forEach((aps) => {
      aps.setAttribute("href", "https://apps.apple.com/in/app/khiladiadda/id1561166178");
   });
}
myTimeout = setTimeout(myDownload, 10000);
document.querySelector(".cross")?.addEventListener("click", () => {
   pop.style.display = "none";
});

// for side menu
function openMenu(e) {
   sidemenu.classList.add("active");
}

function closeMenu(e) {
   sidemenu.classList.remove("active");
}

const linkClickHandler = (link, className) => () => {
   document.querySelector(className + ".active")?.classList.remove("active");
   link.classList.add("active");
   if (className === ".sidemenu-link") {
      toggleButtonTitle.forEach((btn) => (btn.textContent = link.textContent));
      closeMenu();
   }
};

navOpenBtn.addEventListener("click", openMenu);
navCloseBtn.addEventListener("click", closeMenu);

navBarLinks?.forEach((link) =>
   link.addEventListener("click", linkClickHandler(link, ".navbar-link"))
);
sideMenuLinks?.forEach((link) =>
   link.addEventListener("click", linkClickHandler(link, ".sidemenu-link"))
);

Object.values(bg).forEach((element) => {
   element.addEventListener("click", () => {
      sorry.style.display = "none";
      if (element.innerText === "ALL") {
         text.style.display = "none";
         allBlogs.forEach((ele) => {
            ele.classList.remove("hidden");
         });
         allBlogs.slice(0, 8).forEach((ele) => {
            ele.classList.remove("hidden");
         });
         document.querySelector(".pagination-conatiner").classList.remove("hide");
         setCurrentPage(1);
      } else {
         text.style.display = "block";
         text.innerHTML = element.innerHTML;
         allBlogs.forEach((ele) => {
            ele.classList.remove("hidden");
         });
         document.querySelector(".pagination-conatiner").classList.add("hide");

         for (i = 0; i < allBlogs.length + 1; i++) {
            allBlogs[i].classList.remove("hidden");
            // if (tg[i].innerHTML === text.innerHTML) {
            if (tg[i].innerHTML.includes(text.innerHTML)) {
            } else if (tg[i].innerHTML.length > 9 && text.innerHTML === "OTHER GAMES") {
               allBlogs[i].classList.remove("hidden");
            } else {
               allBlogs[i].classList.add("hidden");
            }
         }
      }
   });
});

const target = document.querySelectorAll(".each-profile");
target.forEach((e) => {
   e.children[0].setAttribute("target", "_blank");
});
const navbar = document.querySelector(".navbar");
let lastScroll = 0;

window.addEventListener("scroll", (e) => {
   const currentScroll = window.pageYOffset;

   if (currentScroll - lastScroll > 0 && currentScroll > 350) {
      // hide navbar
      navbar.classList.remove("show");
      navbar.classList.add("hide");
   } else {
      // show navbar
      navbar.classList.remove("hide");
      navbar.classList.add("show");
   }

   lastScroll = currentScroll;
});
$(document).ready(function () {
   $("#gallerySlider").slick({
      dots: false,
      infinite: true,
      speed: 100,
      arrows: true,
      centerMode: true,
      slidesToShow: 4,
      speed: 500,
      autoplay: true,
      autoplaySpeed: 2000,
      slidesToScroll: 1,
      responsive: [
         {
            breakpoint: 480,
            settings: {
               slidesToShow: 1,
               slidesToScroll: 1,
            },
         },
      ],
   });
});
const slide = document.querySelectorAll(".slide_item");

const pagiLimit = 8;
const pageCount = Math.ceil(allBlogs.length / pagiLimit);
let currentPage = 1;

const appendPage = (index) => {
   const pages = document.createElement("button");
   pages.className = "pagination-number";
   pages.innerHTML = index + 1;
   pages.setAttribute("page-index", index + 1);
   pagiNumber.appendChild(pages);
};
const pageNumber = () => {
   for (let i = 0; i < pageCount; i++) {
      appendPage(i);
   }
};

const activePage = () => {
   document.querySelectorAll(".pagination-number").forEach((button) => {
      button.classList.remove("active");
      const pageIndex = Number(button.getAttribute("page-index"));

      pageIndex === currentPage
         ? button.classList.add("active")
         : button.classList.remove("active");
   });
};

// setting current page
const setCurrentPage = (numb) => {
   currentPage = numb;
   activePage();
   const prevRange = (numb - 1) * pagiLimit;
   const currRange = numb * pagiLimit;

   allBlogs.forEach((item, index) => {
      item.classList.add("hidden");

      if (index >= prevRange && index < currRange) {
         item.classList.remove("hidden");
      }
   });
};
// calling page numbers
pageNumber();

document.querySelectorAll(".pagination-number").forEach((button) => {
   var pageIndex = Number(button.getAttribute("page-index"));

   if (pageIndex) {
      button.addEventListener("click", () => {
         setCurrentPage(pageIndex);
      });
   }
});
prevButton?.addEventListener("click", () => {
   if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
   }
});
nextButton?.addEventListener("click", () => {
   if (currentPage < pageCount) {
      setCurrentPage(currentPage + 1);
   }
});
window.addEventListener("load", () => setCurrentPage(1));
// pageHead.style.display = "none";
sec.style.margin = "100px 0 0 0";
