window.addEventListener("load",()=>setTimeout(()=>document.querySelector(".page-loader").classList.add("hide"),500));

const filters=document.querySelectorAll(".filter");
const cards=document.querySelectorAll(".car-card");
const range=document.getElementById("priceRange");
const priceValue=document.getElementById("priceValue");
const noResults=document.getElementById("noResults");
let brand="all";

function render(){
  const max=Number(range.value);
  priceValue.textContent="$"+max.toLocaleString("en-US");
  let count=0;
  cards.forEach(card=>{
    const okBrand=brand==="all"||card.dataset.brand===brand;
    const okPrice=Number(card.dataset.price)<=max;
    card.style.display=okBrand&&okPrice?"block":"none";
    if(okBrand&&okPrice) count++;
  });
  noResults.style.display=count?"none":"block";
}
filters.forEach(btn=>btn.addEventListener("click",()=>{
  filters.forEach(x=>x.classList.remove("active"));
  btn.classList.add("active");
  brand=btn.dataset.filter;
  render();
}));
range.addEventListener("input",render);

const modal=document.getElementById("modal");
const modalTitle=document.getElementById("modalTitle");
const modalText=document.getElementById("modalText");
function openModal(type,car){
  if(type==="car"){
    modalTitle.textContent=car;
    modalText.textContent="Оставьте номер телефона — менеджер расскажет о комплектации, наличии и условиях покупки.";
  }else{
    modalTitle.textContent="Запись на консультацию";
    modalText.textContent="Оставьте контактные данные, и менеджер свяжется с вами.";
  }
  modal.classList.add("show");
}
document.querySelectorAll("[data-modal]").forEach(btn=>btn.addEventListener("click",()=>openModal(btn.dataset.modal,btn.dataset.car)));
document.querySelector(".modal-close").addEventListener("click",()=>modal.classList.remove("show"));
modal.addEventListener("click",e=>{if(e.target===modal)modal.classList.remove("show")});
document.addEventListener("keydown",e=>{if(e.key==="Escape")modal.classList.remove("show")});

function success(){
  const toast=document.getElementById("toast");
  toast.classList.add("show");
  setTimeout(()=>toast.classList.remove("show"),3500);
}
document.getElementById("contactForm").addEventListener("submit",e=>{
  e.preventDefault(); e.target.reset(); success();
});
document.getElementById("modalForm").addEventListener("submit",e=>{
  e.preventDefault(); e.target.reset(); modal.classList.remove("show"); success();
});

const burger=document.querySelector(".burger");
const nav=document.querySelector(".nav");
burger.addEventListener("click",()=>nav.classList.toggle("mobile"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("mobile")));
