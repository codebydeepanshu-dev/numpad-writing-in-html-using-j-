var body =document.body
var h1 = document.querySelector('div h1') 

document.body.addEventListener('keydown',function(aa){
 console.log(aa.code)
 h1.innerHTML = aa.code

})