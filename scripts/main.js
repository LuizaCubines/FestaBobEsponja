function criarBolhas() {
            const container = document.getElementById('bolhas-container');
            const quantidade = 20;
            
            for (let i = 0; i < quantidade; i++) {
                const bolha = document.createElement('div');
                bolha.classList.add('bolha');                              
                const tamanho = Math.random() * 40 + 10;
                bolha.style.width = `${tamanho}px`;
                bolha.style.height = `${tamanho}px`;
                
                bolha.style.left = `${Math.random() * 100}vw`;
                
                const duracao = Math.random() * 10 + 5;
                bolha.style.animationDuration = `${duracao}s`;
                
                bolha.style.animationDelay = `${Math.random() * 5}s`;
                
                container.appendChild(bolha);
            }
        }

        function mostrarDetalhes(elemento) {
            const detalhes = elemento.querySelector('.detalhes-evento');
            
            if (detalhes.style.display === 'block') {
                detalhes.style.display = 'none';
            } else {
                document.querySelectorAll('.detalhes-evento').forEach(d => {
                    d.style.display = 'none';
                });

                detalhes.style.display = 'block';
            }
        }

        function configurarEfeitoJogos() {
            const jogos = document.querySelectorAll('.jogo');
            
            jogos.forEach(jogo => {
                const imagem = jogo.querySelector('.jogo-img');
                
                jogo.addEventListener('mouseenter', () => {
                    imagem.style.transform = 'scale(1.1)';
                });
                
                jogo.addEventListener('mouseleave', () => {
                    imagem.style.transform = 'scale(1)';
                });
            });
        }

        document.addEventListener('DOMContentLoaded', function() {
            criarBolhas();
            configurarEfeitoJogos();
            
            document.querySelectorAll('nav a').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    const targetId = this.getAttribute('href');
                    const targetElement = document.querySelector(targetId);
                    
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }
                });
            });
        });