
  // OFFCANVASS START 
   const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
    [...tooltipTriggerList].map(el => new bootstrap.Tooltip(el));

    // Animate progress bars on load
    window.addEventListener('load', () => {
      const bars = document.querySelectorAll('.progress-bar');
      bars.forEach((bar, index) => {
        const target = bar.getAttribute('data-target');
        setTimeout(() => {
          bar.style.width = target + '%';
        }, index * 300); // Delay for animation
      });
    });
  // OFFCANVASS ENDS

  // JS ANIMATION FOR ALL SESSTION START
    function revealOnScroll() {
  const reveals = document.querySelectorAll('.scroll-reveal');
  for (let i = 0; i < reveals.length; i++) {
    const windowHeight = window.innerHeight;
    const elementTop = reveals[i].getBoundingClientRect().top;
     const revealPoint = 100;

    if (elementTop < windowHeight - revealPoint) {
      reveals[i].classList.add('revealed');
    }
   } }

 window.addEventListener('scroll', revealOnScroll);
 window.addEventListener('load', revealOnScroll);

 // JS ANIMATION FOR ALL SESSTION ENDS

 var type =new Typed(".typing",{
    strings:[ " ","Full-Stack","Web Developer"," PHP And Laravel Developer"],
    typeSpeed:100,
        BackSpeed:60,
        loop:true
})

// const switcher = document.querySelector('.style-switcher-toggler');

// switcher.addEventListener('click', () => {
//   document.querySelector('.style-switcher').classList.toggle('open');  
// });

// window.addEventListener("scroll", () => {
//   if (document.querySelector('.style-switcher').classList.contains("open")) {
//     document.querySelector('.style-switcher').classList.remove("open");  
//   }
// });

// const theme = document.querySelectorAll('.switcher');

// function nurhan(color) {
//   theme.forEach((style) => {
//     if (color === style.getAttribute("title")) {
//       style.removeAttribute('disabled');
//     }else {
//       style.setAttribute('disabled','true');
//     }
//   });
// }

// nurhan("#ec1839");

// const dayNight = document.querySelector(".day-night");

// dayNight.addEventListener('click',() => {
//   dayNight.querySelector("i").classList.toggle("fa-sun");
//   dayNight.querySelector("i").classList.toggle("fa-moon");
//   document.body.classList.toggle("dark");
// })

// window.addEventListener("load" ,() => {
//   if(document.body.classList.contains("dark")){
//    dayNight.querySelector("i").classList.add("fa-sun"); 
//   }else{
//     dayNight.querySelector("i").classList.add("fa-moon"); 
//   }
  
// }) 





