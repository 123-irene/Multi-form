function validName(){
    const name = document.querySelector('.firstname')
   if(name.value.match(/^[A-Za-z]+ [A-Za-z]+$/)){
    name.classList.remove('error-input')
    document.querySelector('.name-error').innerHTML =""
    return true
   }
else{
 name.classList.add('error-input')    
     document.querySelector('.name-error').innerHTML ="This field is required"
}
name.addEventListener('input',()=>{
document.querySelector('.name-error').innerHTML =""
    name.classList.remove('error-input')
})
}

function validEmail() {
    const email = document.querySelector('.email-input')
    if(email.value.trim().match(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)){
  email.classList.remove('error-input')
   document.querySelector('.email-error').innerHTML =""
   return true
    }
    else{
         email.classList.add('error-input')
   document.querySelector('.email-error').innerHTML ="This field id required"
    }
    email.addEventListener('input',()=>{
        email.classList.remove('error-input')
   document.querySelector('.email-error').innerHTML =""
    })
}
function validPhoneNumber(){
    const phoneNumber = document.querySelector('.phone-input')
    if(phoneNumber.value.match(/^(\+233|0)\d{9}$/)){
phoneNumber.classList.remove('error-input')
   document.querySelector('.phone-error').innerHTML =""
   return true
    }
else{

  document.querySelector('.phone-error').innerHTML ="This field is required"
phoneNumber.classList.add('error-input')   
}
phoneNumber.addEventListener('input',()=>{
  document.querySelector('.phone-error').innerHTML =""
phoneNumber.classList.remove('error-input') 
})
}

const Submit = document.querySelector('.button')
Submit.addEventListener('click',()=>{
    validName()
    validEmail()
    validPhoneNumber()
    if(  validName()&&
    validEmail()&&
    validPhoneNumber()){
      window.location.href = 'step2.html'
    }
})