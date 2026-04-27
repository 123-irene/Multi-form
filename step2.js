const back = document.querySelector('.back-button')
back.addEventListener('click',()=>{
    window.location.href= 'Form.html'
})

/*
let para = document.querySelectorAll('.arcade')
let arcades =document.querySelectorAll('.arcade-container')
arcades.forEach(c=>{
  c.addEventListener('click',()=>{
    arcades.forEach(b=>{
      para.forEach(p=>{
      p.addEventListener('click',()=>{
 b.classList.remove('focus')
      })
      })
    })
   para.forEach(p=>{
p.addEventListener('click',()=>{
   c.classList.add('focus')
   })
   }) 
    
  })
})*/

let arcades =document.querySelectorAll('.arcade-container')
arcades.forEach(c=>{
  c.addEventListener('click',()=>{
    arcades.forEach(b=>{
 b.classList.remove('focus')
      })
      c.classList.add('focus')
      })
    })

    


let toggle = document.querySelector('.toggle-checkbox')
let monthly = document.querySelector('.billing-monthly')
let yearly =  document.querySelector('.billing-yearly')



toggle.addEventListener('change',()=>{
  if(toggle.checked){
yearly.classList.add('active')
monthly.classList.remove('active')
document.querySelector('.free').innerHTML = '2 months free'
document.querySelector('.free2').innerHTML = '2 months free'
document.querySelector('.free3').innerHTML = '2 months free'
document.querySelector('.price1').innerHTML ='$90/yr'
document.querySelector('.price2').innerHTML ='$120/yr'
document.querySelector('.price3').innerHTML ='$150/yr'

let next = document.querySelector('.next-button')
next.addEventListener('click',()=>{
arcades.forEach(a=>{
  if(a.classList.contains('focus')){
window.location.href = 'step3b.html'
  }
})
})
  }
  else {
    yearly.classList.remove('active')
monthly.classList.add('active')
document.querySelector('.free').innerHTML = ''
document.querySelector('.free2').innerHTML = ''
document.querySelector('.free3').innerHTML = ''
document.querySelector('.price1').innerHTML ='$9/mo'
document.querySelector('.price2').innerHTML ='$12/mo'
document.querySelector('.price3').innerHTML ='$15/mo'
let next = document.querySelector('.next-button')
next.addEventListener('click',()=>{
arcades.forEach(a=>{
  if(a.classList.contains('focus')){
 
window.location.href = 'step3a.html'
  }
})

})
  }
  
})

let next = document.querySelector('.next-button')
next.addEventListener('click',()=>{

arcades.forEach(a=>{
  if(a.classList.contains('focus')){

window.location.href = 'step3a.html'
  }
})

})


const plans = document.querySelectorAll('.plans p')
let arcade =document.querySelectorAll('.arcade-container')
let selected=null
plans.forEach(plan=>{
  plan.addEventListener('click',()=>{
arcade.forEach(a=>{  
 selected ={
      name:plan.dataset.name,
      price:Number(plan.dataset.price),
 
    }

})
 
    
  })
  localStorage.setItem('selectedPlan',JSON.stringify(selected))
})


let nextButton =document.querySelector('.next-button')
nextButton.addEventListener('click',()=>{
  arcades.forEach(a=>{
 if(a.classList.contains('focus')){
  localStorage.setItem('selectedPlan',JSON.stringify(selected))
   window.location.href = 'step3a.html'
 }

    
  })
 
})
 

//for yearly
 let toggled = document.querySelector('.toggle-checkbox')
 let year =  document.querySelector('.billing-yearly')
const plan = document.querySelectorAll('.plans p')
let arcadeContainer =document.querySelectorAll('.arcade-container')
 let selected1=null
plan.forEach(p=>{
  p.addEventListener('click',()=>{
    arcadeContainer.forEach(a=>{
selected1 ={
      name:p.dataset.name,
      price:Number(p.dataset.price),
 
    }
    })
    
  console.log(selected1)
  })
 
 
})
let nextButt =document.querySelector('.next-button')
nextButt.addEventListener('click',()=>{
if(arcades.classList.contains('focus')){
 localStorage.setItem('selectedPlan',JSON.stringify(selected1))
   window.location.href = 'step3b.html'
}

})