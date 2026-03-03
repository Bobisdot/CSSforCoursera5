function upDate(previewPic) {
    console.log("Жаңарту оқиғасы іске қосылды");
    let displayDiv = document.getElementById('image');
    displayDiv.innerHTML = previewPic.alt;
    displayDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo() {
    let displayDiv = document.getElementById('image');
    displayDiv.style.backgroundImage = "url('')";
    displayDiv.innerHTML = "Суретті көру үшін үстіне апарыңыз немесе Tab пернесін басыңыз.";
}

/* initializeGallery функциясы: 
   Бет жүктелгенде барлық суреттерді тауып, оларға tabindex қосады.
   Бұл суреттерді пернетақтадағы Tab арқылы таңдауға мүмкіндік береді.
*/
function initializeGallery() {
    console.log("Галерея жүктелді, tabindex қосылуда...");
    
    // Барлық 'preview' класы бар суреттерді аламыз
    let images = document.querySelectorAll(".preview");

    // Цикл арқылы әр суретке tabindex="0" атрибутын қосамыз
    for (let i = 0; i < images.length; i++) {
        images[i].setAttribute("tabindex", "0");
        console.log(i + "-ші суретке tabindex қосылды");
    }
}