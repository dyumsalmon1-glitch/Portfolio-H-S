const cars=[
{name:"BMW M5 Competition",brand:"BMW",price:118000,year:2022,power:"625 л.с.",mileage:"18 500 км",image:"https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80"},
{name:"Mercedes-AMG GT",brand:"Mercedes-Benz",price:145000,year:2023,power:"585 л.с.",mileage:"9 200 км",image:"https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=80"},
{name:"Porsche 911 Carrera",brand:"Porsche",price:165000,year:2024,power:"385 л.с.",mileage:"2 100 км",image:"https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=1000&q=80"},
{name:"Audi RS6 Avant",brand:"Audi",price:132000,year:2022,power:"600 л.с.",mileage:"21 000 км",image:"https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=80"},
{name:"Toyota Land Cruiser",brand:"Toyota",price:89000,year:2023,power:"415 л.с.",mileage:"15 400 км",image:"https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80"},
{name:"BMW X5 M",brand:"BMW",price:110000,year:2023,power:"625 л.с.",mileage:"11 700 км",image:"https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=1000&q=80"}];

const grid=document.getElementById("cars"),modal=document.getElementById("modal"),content=document.getElementById("modalContent");
function render(list=cars){grid.innerHTML=list.map((c,i)=>`<article class="car" data-i="${cars.indexOf(c)}"><div class="car-img" style="background-image:url('${c.image}')"></div><div class="car-info"><div class="car-top"><span>${c.brand.toUpperCase()}</span><span>${c.year}</span></div><h3>${c.name}</h3><div class="car-specs"><span>${c.power}</span><span>${c.mileage}</span></div><div class="car-price">$ ${c.price.toLocaleString("en-US")}</div></div></article>`).join("")}
render();

grid.addEventListener("click",e=>{const card=e.target.closest(".car");if(!card)return;const c=cars[card.dataset.i];content.innerHTML=`<img src="${c.image}" alt="${c.name}"><h2>${c.name}</h2><p>${c.year} · ${c.power} · ${c.mileage}</p><p>Автомобиль доступен для просмотра и тест-драйва. Оставьте заявку, и менеджер свяжется с вами.</p><h3>$ ${c.price.toLocaleString("en-US")}</h3><button class="btn" id="modalForm">Записаться на просмотр →</button>`;modal.classList.add("show")});

function form(title="Оставить заявку"){content.innerHTML=`<h2>${title}</h2><p>Оставьте контакты, и мы свяжемся с вами.</p><form class="form" id="form"><input required placeholder="Ваше имя"><input required placeholder="Телефон или email"><textarea placeholder="Какой автомобиль вас интересует?"></textarea><button class="btn">Отправить заявку →</button></form>`;modal.classList.add("show");document.getElementById("form").onsubmit=e=>{e.preventDefault();content.innerHTML='<div class="success">Спасибо!<br><small>Ваша заявка принята.</small></div>'}}

document.getElementById("openContact").onclick=()=>form();
document.getElementById("ctaContact").onclick=()=>form("Подбор автомобиля");
modal.addEventListener("click",e=>{if(e.target===modal||e.target.classList.contains("close"))modal.classList.remove("show")});
document.addEventListener("click",e=>{if(e.target.id==="modalForm")form("Записаться на просмотр")});
document.getElementById("searchBtn").onclick=()=>{const b=document.getElementById("brand").value,p=+document.getElementById("price").value;const found=cars.filter(c=>(!b||c.brand===b)&&c.price<=p);render(found);document.getElementById("catalog").scrollIntoView({behavior:"smooth"})};
document.querySelectorAll(".view-buttons button").forEach((btn,i)=>btn.onclick=()=>{document.querySelectorAll(".view-buttons button").forEach(x=>x.classList.remove("active"));btn.classList.add("active");render(i===0?cars:i===1?cars.filter(c=>c.year>=2023):cars.filter(c=>c.year<2023))});