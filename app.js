// Модалка открыть

let englishOpenModalBtn = document.querySelector('#english-first-modal-btn')
let modalOpenActive = document.querySelector('#modal')


englishOpenModalBtn.addEventListener('click',()=>{
    modalOpenActive.classList.toggle('active')
    
})


//Модалка закрыть

let closeModalBtn = document.querySelector('#close-modal')
closeModalBtn.addEventListener('click',()=>{
    modalOpenActive.classList.remove('active')
})

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalOpenActive.classList.contains('active')) {
    modalOpenActive.classList.remove('active');
  }
});