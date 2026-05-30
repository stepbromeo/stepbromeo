const features = [
{title:'Responsive Design',description:'Looks great on all screen sizes — mobile, tablet, and desktop.',badge:'Bootstrap',badgeColor:'primary'},
{title:'JavaScript Powered',description:'Dynamic content rendered from a JavaScript array on the fly.',badge:'JS',badgeColor:'success'},
{title:'Interactive Components',description:'Modal, Carousel, and validated form all working together.',badge:'Components',badgeColor:'warning'}
];
const featuresContainer = document.getElementById('features-container');
features.forEach(function(item){
const col = document.createElement('div');
col.className = 'col-md-4';
col.innerHTML = `<div class="card h-100 feature-card shadow-sm"><div class="card-body"><span class="badge bg-${item.badgeColor} mb-3">${item.badge}</span><h5 class="card-title fw-bold">${item.title}</h5><p class="card-text text-muted">${item.description}</p></div></div>`;
featuresContainer.appendChild(col);
});
const contactForm = document.getElementById('contactForm');
const successAlert = document.getElementById('successAlert');
contactForm.addEventListener('submit',function(event){
event.preventDefault();
contactForm.classList.add('was-validated');
if(contactForm.checkValidity()){
successAlert.classList.remove('d-none');
contactForm.reset();
contactForm.classList.remove('was-validated');
setTimeout(function(){
successAlert.classList.add('d-none');
},4000);
}
});
 