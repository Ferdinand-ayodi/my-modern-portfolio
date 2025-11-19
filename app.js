 
document.body.style.backgroundColor = "#000";
document.body.style.color = "#fff";


const sections = document.querySelectorAll('section');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('fade-in');
    }
  });
}, { threshold: 0.1 });

sections.forEach(section => observer.observe(section));

console.log("Portfolio JS Loaded Successfully");