let modalNote =  basicLightbox.create(`<div class='note-div-bg'><div class='note-div'>
    <p>З днем народження, пап!<br>
    Це наш подарунок тобі, сподіваємось сподобається<br>
    ТИКАЙ на все, шо бачиш</p>
    <button class='got-btn'>Поняв</button></div></div>`);
modalNote.show();

let modalWin = modalNote.element(); 

const btnClose = modalWin.querySelector('.got-btn');
btnClose.addEventListener('click', ()=>{
        modalNote.close();
          confetti({
    particleCount: 200,
    spread: 120,
    origin: { y: 0.6 } 
  });
});

const btnSonya = document.querySelector('#sonya');
const btnKatya = document.querySelector('#katya');
const btnNazar = document.querySelector('#nazar');

let greetings = basicLightbox.create(`<div class="greetings-bg">
        <div class="greetings-container">
            <div class="wishes">
                <video class="wish-video" controls loop playsinline>
                    <source src="" type="video/mp4">
                </video>
                <p>Пап, вітаю тебе з днем народження<br>
                Бажаю тобі здоров'я, грошей по більше, сил, удачі, гарного настрою, коротше всього самого самого найкращого<br>
                Сподіваюсь наш подарунок тобі сподобається<br>
                Ми тебе всі дуже любимо</p></div>
            <ul class="photo-list">
                <li class="photo-list-li photo-kukolka photo-alien photo-pikmiS"></li>
                <li class="photo-list-li photo-fish photo-vtravi photo-gopnik"></li>
                <li class="photo-list-li photo-nedovolnaK photo-littleN photo-cutie"></li>
                <li class="photo-list-li photo-santaK photo-narukah photo-krutaya"></li>
            </ul>
            <button class="close-btn"><img src="/img/arrow.png" alt="" width='150' height='100'></button>
        </div>
    </div>`,
 {
  onShow: (instance) => {
    const video = instance.element().querySelector('.wish-video')
    video.play()
  }
});
let greetingsEl = greetings.element();
let openedGreetings = greetingsEl.querySelector('.greetings-container');
const closeBtn = greetingsEl.querySelector('.close-btn');
let wishVideo = greetingsEl.querySelector('.wish-video');
function launchConfetti() {
  let duration = 3 * 1000; // 3 секунди
  let end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 5,
      spread: 80,
      origin: { x: Math.random(), y: 0 }
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}

closeBtn.addEventListener('click', ()=>{
    greetings.close();

     setTimeout(() => {
    openedGreetings.classList.remove('sonya', 'katya', 'nazar');
    wishVideo.src = "";
    wishVideo.load();
  }, 300);
});
btnSonya.addEventListener('click', ()=>{
    greetings.show();
    openedGreetings.classList.add('sonya');
});
btnKatya.addEventListener('click', ()=>{
    greetings.show();
    openedGreetings.classList.add('katya');
    wishVideo.src = '/img/katyaWish.mp4';
});
btnNazar.addEventListener('click', ()=>{
    greetings.show();
    openedGreetings.classList.add('nazar');
    wishVideo.src = '/img/nazarWish.mp4';
});


let legVidBtn = document.querySelector('.legendary-vid-btn');
let modalVideo = basicLightbox.create(`<div class="legendary-vid-container-bg">
                <div class='legendary-vid-container'><video class="legendary-vid" controls loop playsinline>
                    <source src="./img/M4H08514.mp4" type="video/mp4">
                </video></div>
                <div class='balloon-cat'><img src="./img/coolCat.png" width='500' height='500'></div>
                 <button class="closeBtn"><img src="/img/arrow.png" alt="" width='150' height='100'></button></div>`,
                 {
  onShow: (instance) => {
    const video = instance.element().querySelector('.legendary-vid')
    video.play()
  }
});

legVidBtn.addEventListener('click',()=> modalVideo.show());
let modalVideoEl = modalVideo.element();
const closeButton = modalVideoEl.querySelector('.closeBtn');
closeButton.addEventListener('click',()=> modalVideo.close());


let reccoonBtn = document.querySelector('.reccoon-btn');
reccoonBtn.addEventListener('click', launchConfetti);