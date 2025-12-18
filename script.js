
let i = 0
let numbers = []

const hasah =document.getElementById('hasah')
const reset =document.getElementById('reset')
const nemeh =document.getElementById('nemeh')
 const value =document.getElementById('val')

let minus = () => {
  i--;
  value.innerHTML=i
}

let zero = () =>{
    i=0
 value.innerHTML=i
}

let add = () => {
   i++;
   value.innerHTML=i
}
nemeh.addEventListener('click',add)
reset.addEventListener('click',zero)
hasah.addEventListener('click', minus)
 

