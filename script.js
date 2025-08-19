script.js
// Alternar conteúdo
function toggleContent(id) {
    const sections = document.querySelectorAll('.hidden-content');
    sections.forEach(section => {
        section.style.display = section.id === id 
            ? section.style.display === 'block' ? 'none' : 'block'
            : 'none';
    });
}

// Criar quadradinhos flutuantes
const colors = ['#ff5ca2','#ff1a6d','#ff99cc','#ffd1e8','#ff80b3'];
for(let i=0; i<40; i++){
    let square = document.createElement('div');
    square.className = 'square';
    square.style.left = Math.random() * 100 + 'vw';
    let size = 10 + Math.random() * 20;
    square.style.width = size + 'px';
    square.style.height = size + 'px';
    square.style.backgroundColor = colors[Math.floor(Math.random()*colors.length)];
    square.style.animationDuration = (5 + Math.random() * 10) + 's';
    square.style.animationDelay = Math.random() * 5 + 's';
    document.body.appendChild(square);
}
