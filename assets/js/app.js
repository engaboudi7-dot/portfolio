$(function(){
  $('#showToast').on('click', function(){
    const toast = new bootstrap.Toast(document.getElementById('liveToast')); toast.show();
  });
  $('#ajaxModal').on('show.bs.modal', async function(){
    const body = this.querySelector('.modal-body'); body.textContent='جارِ التحميل...';
    try{ const r=await fetch('partials/modal-content.html'); body.innerHTML=await r.text(); }catch(e){ body.textContent='تعذر تحميل المحتوى.'; }
  });
  $('#ajaxModal2').on('show.bs.modal', async function(){
    const body = this.querySelector('.modal-body'); body.textContent='جارِ التحميل...';
    try{ const r=await fetch('partials/modal-content-2.html'); body.innerHTML=await r.text(); }catch(e){ body.textContent='تعذر تحميل المحتوى.'; }
  });
  $('#contactForm').on('submit', function(e){
    const d=Object.fromEntries(new FormData(this)); if(!d.message || d.message.trim().length<10){ e.preventDefault(); alert('الرسالة يجب أن تكون 10 أحرف على الأقل'); }
  });
  $('#registerForm').on('submit', function(e){
    const d=Object.fromEntries(new FormData(this)); if(d.password!==d.confirm){ e.preventDefault(); alert('كلمتا المرور غير متطابقتين'); }
  });
});