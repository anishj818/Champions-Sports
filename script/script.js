/* ================= EMAILJS INIT ================= */

(function () {
emailjs.init({
publicKey: "SGZUIkT159vwTUBAm"
});
})();

document.addEventListener("DOMContentLoaded", function () {

window.sendWhatsApp = sendWhatsApp;

let selectedDesign = null;
let orderData = {};
let totalPrice = 700;

const scriptURL = "https://script.google.com/macros/s/AKfycbwDtc-yvDKPJwrPz3IHqfOC4whyylAUx0YX7p7NkkAaN-s308qAvcMXe8vrJjqwAdg/exec";

/* ================= ORDER ID ================= */

function generateOrderId(){

const date = new Date();

const yyyy = date.getFullYear();
const mm = String(date.getMonth()+1).padStart(2,'0');
const dd = String(date.getDate()).padStart(2,'0');

const randomPart = Math.floor(Math.random()*9000+1000);

return `KKE-${yyyy}${mm}${dd}-${randomPart}`;

}

/* ================= STEP NAVIGATION ================= */

function showStep(stepId){

document.querySelectorAll(".step").forEach(step=>{
step.classList.remove("active");
step.classList.add("hidden");
});

const step = document.getElementById(stepId);
step.classList.remove("hidden");
step.classList.add("active");

window.scrollTo({top:0,behavior:"smooth"});

}

/* ================= NAVIGATION ================= */

document.getElementById("nav-home").onclick = ()=>showStep("step1");
document.getElementById("nav-designs").onclick = ()=>showStep("step1");
document.getElementById("nav-customize").onclick = ()=>showStep("step1");
document.getElementById("nav-payment").onclick = ()=>showStep("step3");

/* ================= DESIGN SELECTION ================= */

document.querySelectorAll(".select-design-btn").forEach(button => {

button.addEventListener("click", function(){

const designCard = this.parentElement;
const design = designCard.getAttribute("data-design");

selectedDesign = design;

document.getElementById("customization-section").classList.remove("hidden");

if(design === "1"){

document.getElementById("jersey-front-img").src = "images/design1/design1-front.jpg";
document.getElementById("jersey-back-img").src = "images/design1/design1-back.jpg";

}

if(design === "2"){

document.getElementById("jersey-front-img").src = "images/design2/design2-front.jpg";
document.getElementById("jersey-back-img").src = "images/design2/design2-back.jpg";

}

loadSampleGallery(design);

});

});

/* ================= SAMPLE GALLERY ================= */

function loadSampleGallery(design){

const galleryContainer = document.getElementById("gallery-container");

galleryContainer.innerHTML="";

let images=[];

for(let i=1;i<=8;i++){
images.push(`images/design${design}/sample${i}.jpg`);
}

const infiniteImages=[...images,...images];

infiniteImages.forEach(src=>{

const img=document.createElement("img");

img.src=src;
img.className="sample-image";

galleryContainer.appendChild(img);

});

}

/* mobile swap support */
let startX=0;
let scrollLeft=0;

const gallery=document.getElementById("gallery-container");

gallery.addEventListener("touchstart",(e)=>{

startX=e.touches[0].pageX;
scrollLeft=gallery.scrollLeft;

});

gallery.addEventListener("touchmove",(e)=>{

const x=e.touches[0].pageX;
const walk=startX-x;

gallery.scrollLeft=scrollLeft+walk;

});
/* ================= LIVE PREVIEW ================= */

const playerNameInput=document.getElementById("player-name");
const jerseyNumberInput=document.getElementById("jersey-number");

const previewName=document.getElementById("preview-name");
const previewNumber=document.getElementById("preview-number");

playerNameInput.addEventListener("input",updatePreview);
jerseyNumberInput.addEventListener("input",updatePreview);

function updatePreview(){

previewName.textContent=playerNameInput.value.toUpperCase();
previewNumber.textContent=jerseyNumberInput.value;

}

/* ================= PRICE SYSTEM ================= */

const sizeSelect=document.getElementById("size");
const totalPriceDisplay=document.getElementById("total-price");

sizeSelect.addEventListener("change",updatePrice);

function updatePrice(){

const size=sizeSelect.value;

if(size==="2XL"||size==="3XL"||size==="4XL"){
totalPrice=800;
}else{
totalPrice=700;
}

totalPriceDisplay.textContent=`₹${totalPrice}`;

}

/* ================= STEP 1 VALIDATION ================= */

document.getElementById("continue-btn").addEventListener("click",function(){

const playerName=playerNameInput.value.trim();
const jerseyNumber=jerseyNumberInput.value.trim();
const size=sizeSelect.value;

if(!selectedDesign){
alert("Please select a design first.");
return;
}

if(!playerName){
alert("Enter Player Name");
return;
}

if(!jerseyNumber){
alert("Enter Jersey Number");
return;
}

if(!size){
alert("Select Size");
return;
}

showStep("step2");

});

/* ================= STEP 2 ================= */

document.getElementById("proceed-payment-btn").addEventListener("click",function(){

const fullName=document.getElementById("full-name").value.trim();
const mobile=document.getElementById("mobile").value.trim();
const address=document.getElementById("address").value.trim();
const email=document.getElementById("email").value.trim();

const playerName=playerNameInput.value.trim();
const jerseyNumber=jerseyNumberInput.value.trim();
const size=sizeSelect.value;
const sleeveType=document.getElementById("sleeve-type").value;

if(!fullName||!mobile||!email||!address){
alert("Please fill all details");
return;
}

const orderId=generateOrderId();

document.getElementById("order-id-display").innerText = orderId;

orderData={
order_id:orderId,
full_name:fullName,
mobile:mobile,
email:email,
address:address,
player_name:playerName,
jersey_number:jerseyNumber,
size:size,
sleeve_type:sleeveType,
selected_design:selectedDesign,
total_price:totalPrice
};

generateQRCode();

showStep("step3");

});

/* ================= QR CODE ================= */

function generateQRCode(){

const upiId="aniketjangra56789@okicici";
const amount=150;

const upiURL=`upi://pay?pa=${upiId}&pn=Champion%20Sports&am=${amount}&cu=INR`;

const qrContainer=document.getElementById("qr-code");

qrContainer.innerHTML="";

new QRCode(qrContainer,{
text:upiURL,
width:200,
height:200
});

}

/* ================= CLOUDINARY UPLOAD ================= */

async function uploadScreenshot(file){

const url="https://api.cloudinary.com/v1_1/dbzzysjt8/image/upload";

const formData=new FormData();

formData.append("file",file);
formData.append("upload_preset","jersey_payment_champions_print");

const response=await fetch(url,{
method:"POST",
body:formData
});

const data=await response.json();

return data.secure_url;

}

/* ================= PAYMENT CONFIRM ================= */

console.log(orderData);
document.getElementById("confirm-payment").addEventListener("click",async function(){

const btn=this;
btn.disabled=true;

const txnId=document.getElementById("txn-id").value.trim();
const screenshot=document.getElementById("payment-screenshot").files[0];

if(!txnId){
alert("Enter Transaction ID");
btn.disabled=false;
return;
}

if(!screenshot){
alert("Upload payment screenshot");
btn.disabled=false;
return;
}

try{

const screenshotURL=await uploadScreenshot(screenshot);

orderData.txn_id=txnId;
orderData.screenshot=screenshotURL;

/* SAVE TO GOOGLE SHEET */

await fetch(scriptURL,{
method:"POST",
body:JSON.stringify(orderData),
mode:"no-cors"
});

/* SEND EMAIL */

await emailjs.send(
"service_bu0kba3",
"template_mrcyy0d",
{
order_id: orderData.order_id,
full_name: orderData.full_name,
mobile: orderData.mobile,
email: orderData.email,
selected_design: orderData.selected_design,
player_name: orderData.player_name,
jersey_number: orderData.jersey_number,
size: orderData.size,
sleeve_type: orderData.sleeve_type,
total_price: orderData.total_price,
txn_id: orderData.txn_id,
screenshot: orderData.screenshot
}
);

/* SEND WHATSAPP */

showStep("confirmation");
sendWhatsApp();

}catch(err){

console.error(err);
alert("Payment verification failed");

}

btn.disabled=false;

});

/* ================= WHATSAPP ================= */

function sendWhatsApp(){

const adminNumber="919588522795";

const customerNumber=orderData.mobile.replace(/\D/g,'');

const message=`New Jersey Order

Order ID: ${orderData.order_id}

Customer: ${orderData.full_name}

Phone: ${orderData.mobile}

Design: ${orderData.selected_design}

Player Name: ${orderData.player_name}

Number: ${orderData.jersey_number}

Size: ${orderData.size}

Price: ₹${orderData.total_price}

Transaction ID: ${orderData.txn_id}`;

const adminURL="https://wa.me/"+adminNumber+"?text="+encodeURIComponent(message);

window.open(adminURL,"_blank");


/* customer message */

setTimeout(()=>{

const customerMessage=`Hello ${orderData.full_name},

Your KKE Esports Jersey order has been received.

Order ID: ${orderData.order_id}

Player: ${orderData.player_name}
Number: ${orderData.jersey_number}
Size: ${orderData.size}

Our team will contact you soon.

Thank you for ordering from KKE Esports.`;

const customerURL="https://wa.me/91"+customerNumber+"?text="+encodeURIComponent(customerMessage);

window.open(customerURL,"_blank");

},1500);

}

/* ================= INIT ================= */

updatePrice();

});

/* ================= Auto scroll ================= */

let scrollPosition = 0;

function autoScrollGallery(){

const gallery = document.getElementById("gallery-container");

scrollPosition += 1;

if(scrollPosition >= gallery.scrollWidth / 2){
scrollPosition = 0;
}

gallery.scrollLeft = scrollPosition;

}

setInterval(autoScrollGallery,20);