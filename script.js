//mobile navigation
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click",function(){
    navLinks.classList.toggle("show");
});
//close menu after clicking link
document.querySelectorAll("#navLinks a").forEach(link =>{
    link.addEventListener("click",function(){navLinks.classList.remove(show);

    })
})
//contact form
const contactForm = document.getElementById("contactForm");
const response = document.getElementById("response");
contactForm.addEventListener("submit",function(event){event.preventDefault();
    const name = document.getElementById("name").value;
    response.textContent = `Thank you, ${name}!, Your message has been received.`;
    contactForm.reset();
})