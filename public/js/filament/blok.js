document.addEventListener('keydown', function(e){
    if(e.key == 'F12'){
        e.preventDefault();
        alert('Akses Developer Tools Dibatasi');
    }
    if(e.ctrlKey && e.key.toLowerCase() == 'u'){
        e.prevenDefault();
        alert('Akses Source Code Dibatasi!');
    }
    if(e.ctrlKey && e.key.toLowerCase() == 's'){
        e.prevenDefault();
        alert('Fungsi Save Dimatikan!');
    }
    if(e.ctrlKey && e.key.toLowerCase() == 'p'){
        e.prevenDefault();
        alert('Fungsi Print Dimatikan!');
    }
    if(e.ctrlKey && e.shiftKey && (e.key == 'I' || e.key == 'J' || e.key == 'C')){
        e.preventDefault();
        alert('Akses Developer Tools Dibatasi!');
    }
    if(e.ctrlKey && e.shiftKey && e.key.toLowerCase() == 'k'){
        e.preventDefault();
        alert('Akses Developer Tools Dibatasi!')
    }
    if(e.ctrlKey && e.shiftKey && e.key.toLowerCase() == 'm'){
        e.preventDefault();
        alert('Akses Developer Tools Dibatasi!')
    }
    if(e.ctrlKey && e.shiftKey && e.key.toLowerCase() == 'e'){
        e.preventDefault();
        alert('Akses Developer Tools Dibatasi!')
    }
    if(e.ctrlKey && e.shiftKey && e.key.toLowerCase() == 'q'){
        e.preventDefault();
        alert('Akses Developer Tools Dibatasi!')
    }
});

document.addEventListener('contextmenu', function(e){
    e.preventDefault();
    alert('Klik Kanan Dimatikan!');
});

let bukaToolsDev = false;

setInterval(function() {
    if(!bukaToolsDev){
        if(window.outerWidth - window.innerWidth < 160 || window.outerHeight - window.innerHeight < 160){
            bukaToolsDev = true;
            window.location.href = return abort(404);
        }
    }else{
        bukaToolsDev = false;
    }
});