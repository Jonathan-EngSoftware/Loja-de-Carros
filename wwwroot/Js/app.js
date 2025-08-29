document.addEventListener('DOMContentLoaded', () => {
    const usuarioLogado = JSON.parse(sessionStorage.getItem('usuarioLogado'));

    if (!usuarioLogado) {
        window.location.href = 'login.html';
        return; 
    }
    // Painel principal
    const nomeUsuarioLogado = document.getElementById('nomeUsuarioLogado');
    const btnLogout = document.getElementById('btnLogout');
    const painelAdmin = document.getElementById('painelAdmin');
    const btnBuscar = document.getElementById('btnBuscar');
    const inputBuscaModelo = document.getElementById('inputBuscaModelo');
    const corpoTabelaCarros = document.getElementById('corpoTabelaCarros');
    const formAdicionarCarro = document.getElementById('formAdicionarCarro');

    const apiBaseUrl = 'http://localhost:5073'; 

    nomeUsuarioLogado.textContent = usuarioLogado.nomeUsuario;
    // Login e controle de acesso dos administradores
    if (usuarioLogado.tipoUsuario === 'Administrador') {
        painelAdmin.style.display = 'block';
    }


    async function buscarCarros() {
        const modelo = inputBuscaModelo.value;
        const url = modelo ? `${apiBaseUrl}/api/Busca/carros?modelo=${modelo}` : `${apiBaseUrl}/api/Busca/carros`;

        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error('Erro ao buscar carros.');
            const carros = await response.json();
            exibirCarros(carros);
        } catch (error) {
            console.error('Falha na requisição:', error);
            alert('Não foi possível buscar os carros.');
        }
    }
    // Exibição dos carros na tabela
    function exibirCarros(carros) {
        corpoTabelaCarros.innerHTML = '';
        if (carros.length === 0) {
            corpoTabelaCarros.innerHTML = `<tr><td colspan="5">Nenhum carro encontrado.</td></tr>`;
            return;
        }

        carros.forEach(carro => {
            const tr = document.createElement('tr');
            const botaoRemoverHtml = usuarioLogado.tipoUsuario === 'Administrador'
                ? `<td><button class="btn-remover" onclick="removerCarro(${carro.id})">Remover</button></td>`
                : '<td>-</td>';

            tr.innerHTML = `
                <td>${carro.id}</td>
                <td>${carro.modelo}</td>
                <td>${carro.ano}</td>
                <td>R$ ${carro.preco.toFixed(2)}</td>
                ${botaoRemoverHtml}
            `;
            corpoTabelaCarros.appendChild(tr);
        });
    }

    async function adicionarCarro(event) {
        event.preventDefault();
        // Exemplo simples de autenticação
        const adminUser = 'admin';
        const adminSenha = 'admin123';

        const modelo = document.getElementById('inputModelo').value;
        const ano = document.getElementById('inputAno').value;
        const preco = document.getElementById('inputPreco').value;
        const carro = { modelo, ano: parseInt(ano), preco: parseFloat(preco) };

        try {
            const url = `${apiBaseUrl}/api/Admin/carros/cadastrar?adminUser=${adminUser}&adminSenha=${adminSenha}`;
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(carro),
            });

            if (response.ok) {
                alert('Carro cadastrado com sucesso!');
                formAdicionarCarro.reset();
                buscarCarros();
            } else {
                alert('Erro ao cadastrar carro.');
            }
        } catch (error) {
            console.error('Falha ao adicionar carro:', error);
            alert('Ocorreu um erro de comunicação com a API.');
        }
    }

    window.removerCarro = async function(id) {
        if (!confirm(`Tem certeza que deseja remover o carro com ID ${id}?`)) return;
        // Exemplo de remoção simples de autenticação
        const adminUser = 'admin'; 
        const adminSenha = 'admin123'; 

        try {
            const url = `${apiBaseUrl}/api/Admin/carros/remover/${id}?adminUser=${adminUser}&adminSenha=${adminSenha}`;
            const response = await fetch(url, { method: 'DELETE' });

            if (response.ok) {
                alert('Carro removido com sucesso!');
                buscarCarros();
            } else {
                alert('Erro ao remover carro.');
            }
        } catch (error) {
            console.error('Falha ao remover carro:', error);
            alert('Ocorreu um erro de comunicação com a API.');
        }
    }
    // Função para logout
    function fazerLogout() {
        sessionStorage.removeItem('usuarioLogado');
        window.location.href = 'login.html';
    }

    btnBuscar.addEventListener('click', buscarCarros);
    btnLogout.addEventListener('click', fazerLogout);
    if (usuarioLogado.tipoUsuario === 'Administrador') {
        formAdicionarCarro.addEventListener('submit', adicionarCarro);
    }

    buscarCarros();
});