var emails = document.getElementById("inputEmail4")
var alerts = document.getElementById("alerts")
var toast = document.getElementById('liveToast')

emails.onkeyup = function(){
toast.style.display = "block"
}