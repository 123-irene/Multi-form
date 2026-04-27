
const back = document.querySelector('.back-button')
back.addEventListener('click',()=>{
window.location.href = 'step3a.html'
})
const confirm = document.querySelector('.confirm-button')
confirm.addEventListener('click',()=>{
   window.location.href = 'summary.html' 
})

let addOns = JSON.parse(localStorage.getItem('added')) || [];

const addOnList= document.querySelector('.summary-addons')
addOnList.innerHTML="";
addOns.forEach(a=>{
const item = document.createElement('div')
item.className ="summary-addons";
item.innerHTML = `<div class="text1">${a.name}<span class="onlineprice">$${a.price}/mo</span></div>

`
addOnList.appendChild(item);
})

let plans= JSON.parse(localStorage.getItem('selectedPlan'))
document.querySelector('.arcade').innerHTML=`<p class="arcade"><strong>${plans.name}(Monthly)</strong><span class="price"><strong>$${plans.price}/mo</strong></span></p>`
//reduce is used for calculations of array
let addOnTotal = addOns.reduce((sum,a)=>sum+a.price,0)
let total = addOnTotal +Number(plans.price)
document.querySelector('.total-price').innerHTML = `$${total}/mo`



