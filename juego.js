const draggables = document.querySelectorAll('.draggable');
const bins = document.querySelectorAll('.bin');

draggables.forEach(item => {
    item.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', item.id);
    });
});

bins.forEach(bin => {
    bin.addEventListener('dragover', (e) => {
        e.preventDefault();
        bin.classList.add('hover');
    });

    bin.addEventListener('dragleave', () => {
        bin.classList.remove('hover');
    });

    bin.addEventListener('drop', (e) => {
        e.preventDefault();
        bin.classList.remove('hover');
        
        const id = e.dataTransfer.getData('text');
        const draggableElement = document.getElementById(id);
        
        if (!draggableElement) return;

        const itemType = draggableElement.getAttribute('data-type');
        const binType = bin.getAttribute('data-accept');

        if (itemType === binType) {
            // Acierto
            bin.querySelector('.face').innerText = '🤩';
            draggableElement.style.display = 'none'; // Desaparece la basura
            
            // Sonido de éxito (puedes añadir uno real)
            console.log("¡Correcto!");

            // Verificar si ganaron
            checkWin();

            setTimeout(() => {
                bin.querySelector('.face').innerText = '😊';
            }, 800);
        } else {
            // Error
            bin.querySelector('.face').innerText = '❌';
            bin.style.shake; // Podrías añadir una animación de vibración aquí
            setTimeout(() => {
                bin.querySelector('.face').innerText = '😊';
            }, 800);
        }
    });
});

function checkWin() {
    const remaining = Array.from(draggables).filter(i => i.style.display !== 'none');
    if (remaining.length === 0) {
        alert("¡Felicidades! Has limpiado el planeta. 🌳✨");
        location.reload(); // Reiniciar juego
    }
}