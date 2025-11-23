const frases = [
            "Frase 1: Probando frase 1.",
            "Frase 2: Esto es una prueba frase 2.",
            "Frase 3: Frase 3 de prueba."
        ];

        let indiceActual = 0;
        const elementoCarrusel = document.getElementById('carrusel-texto');

        function cambiarTexto() {
            elementoCarrusel.innerText = frases[indiceActual];
            
            indiceActual++;
            if (indiceActual >= frases.length) {
                indiceActual = 0;
            }
        }
        cambiarTexto();
        setInterval(cambiarTexto, 2000);