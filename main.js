/*==============================
PRELOADER
==============================*/

window.addEventListener("load",function(){

document.body.classList.add("loaded");

});

/*==============================
HEADER SCROLL
==============================*/

const header=document.querySelector(".header");

window.addEventListener("scroll",()=>{

if(window.scrollY>60){

header.classList.add("scrolled");

}else{

header.classList.remove("scrolled");

}

});

/*==============================
SMOOTH SCROLL
==============================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        // Không xử lý smooth scroll cho nút mở popup
        if(this.classList.contains("open-popup")){
            return;
        }

        const target=document.querySelector(this.getAttribute("href"));

        if(target){
            e.preventDefault();

            target.scrollIntoView({
                behavior:"smooth",
                block:"start"
            });
        }

    });

});

/*==============================
FADE UP
==============================*/

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:.2
});

document.querySelectorAll(".fade-up").forEach(el=>{

observer.observe(el);

});

/*==============================
COUNTER
==============================*/

const counters=document.querySelectorAll(".counter");

counters.forEach(counter=>{

counter.innerText="0";

const update=()=>{

const target=+counter.getAttribute("data-target");

const c=+counter.innerText;

const increment=target/120;

if(c<target){

counter.innerText=`${Math.ceil(c+increment)}`;

setTimeout(update,15);

}else{

counter.innerText=target;

}

}

update();

});

/*==============================
BACK TO TOP
==============================*/

const topBtn=document.createElement("div");

topBtn.innerHTML='<i class="fa-solid fa-arrow-up"></i>';

topBtn.className="backTop";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.classList.add("active");

}else{

topBtn.classList.remove("active");

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

/*==============================
NAVBAR ACTIVE
==============================*/

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
    let current = "";
    // Sử dụng window.scrollY thay cho pageYOffset để đảm bảo tương thích mọi trình duyệt
    const scrollPosition = window.scrollY; 

    sections.forEach(section => {
        // Lấy khoảng cách từ đỉnh section đến đỉnh trang, trừ đi độ cao của header (khoảng 150px)
        const top = section.offsetTop - 150;
        const height = section.clientHeight;

        if (scrollPosition >= top && scrollPosition < top + height) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        // Kiểm tra nếu thuộc tính href trùng khớp với id của section hiện tại
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});

/*==============================
BUTTON RIPPLE
==============================*/

document.querySelectorAll(".btn").forEach(btn=>{

btn.addEventListener("click",function(e){

const circle=document.createElement("span");

circle.classList.add("ripple");

this.appendChild(circle);

const x=e.clientX-this.offsetLeft;

const y=e.clientY-this.offsetTop;

circle.style.left=x+"px";

circle.style.top=y+"px";

setTimeout(()=>{

circle.remove();

},600);

});

});