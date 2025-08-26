let menu = document.getElementById('menu');
let close = document.getElementById('close');
let pre = document.getElementById('pre-ul');

menu.addEventListener('click', () => {
    menu.style.display = 'none';
    close.style.display = 'inline-block';
    pre.style.display = 'block'
});

close.addEventListener('click', () => {
    menu.style.display = 'inline-block';
    close.style.display = 'none';
    pre.style.display = 'none'
})