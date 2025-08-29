// Validação de login para o usuário.
document.addEventListener('DOMContentLoaded', () => {
    const formLogin = document.getElementById('formLogin');
    const mensagemErro = document.getElementById('mensagemErro');
    const apiBaseUrl = 'http://localhost:5073'; 
    
    formLogin.addEventListener('submit', async (event) => {
        event.preventDefault();
        mensagemErro.textContent = ''; 

        const nomeUsuario = document.getElementById('inputUsuario').value;
        const senha = document.getElementById('inputSenha').value;

        try {
            const response = await fetch(`${apiBaseUrl}/api/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ nomeUsuario, senha }),
            });

            if (response.ok) {
                const usuario = await response.json();

                // Salva os dados do usuário no navegador
                // Isso permite saber quem está logado nas outras páginas
                sessionStorage.setItem('usuarioLogado', JSON.stringify(usuario));

                window.location.href = 'index.html';
            } else {
                mensagemErro.textContent = 'Usuário ou senha inválidos.';
            }
        } catch (error) {
            console.error('Erro no login:', error);
            mensagemErro.textContent = 'Falha de comunicação com o servidor.';
        }
    });
});