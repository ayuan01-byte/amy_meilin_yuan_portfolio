const dialog=document.querySelector('dialog')
document.querySelectorAll('.gallery button').forEach(b=>b.onclick=()=>{dialog.querySelector('img').src=b.firstChild.src;dialog.showModal()})
dialog.onclick=()=>dialog.close()
document.querySelectorAll('.bar button').forEach(b=>b.onclick=()=>{
document.querySelector('.cards').classList.toggle('rows',b.id==='list')
document.querySelectorAll('.bar button').forEach(x=>x.setAttribute('aria-pressed',x===b))})
