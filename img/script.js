const carrusel= document.getElementById('carrusel-inner')
const total=3
let index=0

setInterval(()=>{
  index=(index+1)%total
  carrusel.style.transform=`translateX(-${index*100}%)`
},3000)