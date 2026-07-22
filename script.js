const CAMPOS = 'input:not([type="submit"]):not([type="button"]), select, textarea';

function ListaDinamica(config) {
    const form  = document.querySelector(config.form);
    const lista = document.querySelector(config.lista);

    if (!form || !lista) {
        console.warn('ListaDinamica: no encuentro "' + config.form + '" o "' +
                     config.lista + '". ¿Está el <script> antes de </body>?');
        return;
    }

    const separador   = config.separador   ?? ' · ';
    const textoBorrar = config.textoBorrar ?? 'Eliminar';
    const textoVacio  = config.textoVacio  ?? 'Todavía no hay nada por aquí.';

    ponerEstilos();
    lista.classList.add('lista-dinamica');

    const vacia = textoVacio === '' ? null : document.createElement('p');
    if (vacia) {
        vacia.className = 'lista-vacia';
        vacia.textContent = textoVacio;
        lista.insertAdjacentElement('beforebegin', vacia);
    }

    function revisarSiEstaVacia() {
        if (vacia) vacia.style.display = lista.children.length ? 'none' : 'block';
    }

    form.addEventListener('submit', function (evento) {
        evento.preventDefault(); 

        const campos  = form.querySelectorAll(CAMPOS);
        const valores = [...campos].map(c => c.value.trim()).filter(v => v !== '');

        if (valores.length === 0) return; // todo vacío: no añadimos nada

        lista.appendChild(crearItem(valores.join(separador), textoBorrar, revisarSiEstaVacia));
        revisarSiEstaVacia();

        form.reset();
        campos[0].focus(); 
    });

    revisarSiEstaVacia();
}

function crearItem(texto, textoBorrar, alBorrar) {
    const item = document.createElement('li');
    item.className = 'lista-item';

    const span = document.createElement('span');
    span.textContent = texto; 

    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'lista-borrar';
    boton.textContent = textoBorrar;

    boton.addEventListener('click', function () {
        item.remove();
        alBorrar();
    });

    item.append(span, boton);
    return item;
}

function ponerEstilos() {
    if (document.getElementById('estilos-lista')) return; 

    const estilos = document.createElement('style');
    estilos.id = 'estilos-lista';
    estilos.textContent = `
        .lista-dinamica { list-style: none; margin: 0; padding: 0 10px 10px; }
        .lista-item {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            margin-bottom: 8px;
        }
        .lista-vacia { margin: 0; padding: 0 10px 10px; }
    `;
    document.head.appendChild(estilos);
}


/* ============================================================
   CONFIGURACIÓN 
   ============================================================ */

ListaDinamica({
    form:        '#formElementos',
    lista:       '#listaElementos',
    textoVacio:  '',
    textoBorrar: 'Eliminar ❌'
});