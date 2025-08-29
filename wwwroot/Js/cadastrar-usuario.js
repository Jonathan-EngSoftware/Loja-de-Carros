document.addEventListener('DOMContentLoaded', () => {
.
    const adminLogado = JSON.parse(sessionStorage.getItem('usuarioLogado'));

    // Verifica se o admin está logado e é do tipo "Administrador"
    if (!adminLogado || adminLogado.tipoUsuario !== 'Administrador') {
        alert('Acesso negado. Apenas administradores podem cadastrar usuários.');
        window.location.href = 'login.html';
        return; 
    }

    const formCadastro = document.getElementById('formCadastro');
    const mensagem = document.getElementById('mensagem');
    const apiBaseUrl = 'http://localhost:5073'; 

    formCadastro.addEventListener('submit', async (event) => {
        event.preventDefault(); 
        mensagem.textContent = '';
        mensagem.className = ''; 

        // Pega os dados do novo usuário do formulário
        const novoUsuario = document.getElementById('inputNovoUsuario').value;
        const novaSenha = document.getElementById('inputNovaSenha').value;
        const confirmarSenha = document.getElementById('inputConfirmarSenha').value;
        

        if (novaSenha !== confirmarSenha) {
            mensagem.textContent = 'As senhas não coincidem!';
            mensagem.className = 'mensagem-erro'; 
            return;
        }

        // Cria o novo usuário para enviar no corpo da requisição
        const dadosNovoUsuario = {
            nomeUsuario: novoUsuario,
            senha: novaSenha,
            tipoUsuario: "Consulta"
            
        };

        
        const adminUser = adminLogado.nomeUsuario;
        
        const adminSenha = 'admin123';

        try {
            const url = `${apiBaseUrl}/api/Admin/usuarios/adicionar?adminUser=${adminUser}&adminSenha=${adminSenha}`;

            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(dadosNovoUsuario),
            });

            if (response.ok) {
                mensagem.textContent = 'Vendedor cadastrado com sucesso!';
                mensagem.className = 'mensagem-sucesso';
                formCadastro.reset(); 
            } else {
                // Tenta ler a mensagem de erro da API
                const erro = await response.text();
                mensagem.textContent = `Erro ao cadastrar: ${erro}`;
                mensagem.className = 'mensagem-erro';
            }
        } catch (error) {
            console.error('Erro ao cadastrar usuário:', error);
            mensagem.textContent = 'Falha de comunicação com o servidor.';
            mensagem.className = 'mensagem-erro';
        }
    });
});