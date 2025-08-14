document.addEventListener('DOMContentLoaded',function() {
    const itemsPorPagina = 12;
    let paginaActual = 1;

    const listaContainer = document.getElementById('lista-items');
    const paginacionContainer = document.getElementById('paginacion-controles');
    
    function mostrarPagina(pagina) {
        listaContainer.innerHTML = ''; 
        paginaActual = pagina;

        const indiceInicio = (pagina - 1) * itemsPorPagina;
        const indiceFin = indiceInicio + itemsPorPagina;
        const itemsPaginados = todasLasRazas.slice(indiceInicio, indiceFin);


        for (const raza of itemsPaginados) {
            const itemHtml = `
                <div class="col-md-4 col-lg-3">
                    <div class="card h-100">
                        <img src="${raza.imagenUrl}" class="card-img-top" alt="${raza.nombre}">
                        <div class="card-body">
                            <h5 class="card-title">${raza.nombre}</h5>
                            <p class="card-text"><strong>Origen:</strong> ${raza.origen}</p>
                            <p class="card-text"><strong>Temperamento:</strong> ${raza.temperamento}</p>
                        </div>
                    </div>
                </div>
            `;
            listaContainer.innerHTML += itemHtml;
        }
        actualizarBotonesActivos();
    }

    function configurarPaginacion() {
        const totalPaginas = Math.ceil(todasLasRazas.length / itemsPorPagina);
        paginacionContainer.innerHTML = ''; 

        for (let i = 1; i <= totalPaginas; i++) {
            const li = document.createElement('li');
            li.className = 'page-item';
            
            const a = document.createElement('a');
            a.className = 'page-link';
            a.href = '#';
            a.innerText = i;
            a.setAttribute('data-page', i);

            a.addEventListener('click', function (event) {
                event.preventDefault(); 
                const paginaSolicitada = parseInt(this.getAttribute('data-page'));
                mostrarPagina(paginaSolicitada);
            });
            
            li.appendChild(a);
            paginacionContainer.appendChild(li);
        }
    }
    
    function actualizarBotonesActivos() {
        const botones = paginacionContainer.querySelectorAll('.page-link');
        botones.forEach(boton => {
            boton.parentElement.classList.remove('active');
            if (parseInt(boton.getAttribute('data-page')) === paginaActual) {
                boton.parentElement.classList.add('active');
            }
        });
    }

    mostrarPagina(1);
    configurarPaginacion();
});