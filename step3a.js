let checkbox = document.querySelector('.checkbox')
let checkbox2 = document.querySelector('.checkbox2')
let checkbox3 = document.querySelector('.checkbox3')
let container = document.querySelector('.content')
let container2 = document.querySelector('.content2')
let  container3 = document.querySelector('.content3')
container.addEventListener('click',()=>{
    if(checkbox.checked){
  container.classList.add('focus')

    }
    else{
         container.classList.remove('focus') 
    }
})
container2.addEventListener('click',()=>{
    if(checkbox2.checked){
  container2.classList.add('focus')

    }
    else{
         container2.classList.remove('focus') 
    }
})
container3.addEventListener('click',()=>{
    if(checkbox3.checked){
  container3.classList.add('focus')
  
    }
    else{
         container3.classList.remove('focus') 
    }
})
const back = document.querySelector('.back-button')
back.addEventListener('click',()=>{
    window.location.href = 'step2.html'
})
const next =document.querySelector('.next-button')
next.addEventListener('click',()=>{
  if(checkbox.checked||checkbox2.checked||checkbox3.checked){
  window.location.href = 'step4a.html'
  }
})


let addOns = document.querySelectorAll('.add-ons input')
let box = document.querySelector('.check')
addOns.forEach(addOn=>{
  addOn.addEventListener('click',()=>{
    let add = [];
addOns.forEach(box=>{
  if(box.checked){
  add.push({
  name:box.dataset.name,
  price:Number(box.dataset.price)
  
})
  }
 
})
 localStorage.setItem('added',JSON.stringify(add))
  })
 
})
let nextButton=document.querySelector('.next-button')
nextButton.addEventListener('click',()=>{
  
 localStorage.setItem('added',JSON.stringify(add))
  window.location.href = 'step4a.html'

})