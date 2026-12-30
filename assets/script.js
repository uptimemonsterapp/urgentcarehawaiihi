document.addEventListener("DOMContentLoaded",function(){var b=document.getElementById("burger"),m=document.getElementById("mobileMenu"),a=document.getElementById("accBtn"),p=document.getElementById("accPanel");
if(b&&m){b.addEventListener("click",function(){var o=m.classList.toggle("open");b.setAttribute("aria-expanded",o);});}
if(a&&p){a.addEventListener("click",function(){var o=p.classList.toggle("open");a.setAttribute("aria-expanded",o);});}});
