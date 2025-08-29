document.addEventListener('DOMContentLoaded', () => {

 
    // Verificamos se o admin está logado.
    const adminLogado = JSON.parse(sessionStorage.getItem('usuarioLogado'));

    if (!adminLogado || adminLogado.tipoUsuario !== 'Administrador') {
        alert('Acesso negado. Apenas administradores podem cadastrar carros.');
        window.location.href = 'login.html';
        return;
    }

   
    const formCadastroCarro = document.getElementById('formCadastroCarro');
    const mensagem = document.getElementById('mensagem');
    const tabelaUltimosCarrosBody = document.querySelector('#tabelaUltimosCarros tbody');
    const apiBaseUrl = 'http://localhost:5073'; 
    function formatarMoeda(valor) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(valor);
}

    // Função para buscar e exibir os carros cadastrados
    async function buscarUltimosCarros() {
        try {
            const response = await fetch(`${apiBaseUrl}/api/Busca/carros`);
            if (!response.ok) return;

            const carros = await response.json();
            // Para exibir até 5 carros mais recentes
            const carrosRecentes = carros.sort((a, b) => b.id - a.id).slice(0, 5);

            tabelaUltimosCarrosBody.innerHTML = '';
            carrosRecentes.forEach(carro => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${carro.id}</td>
                    <td>${carro.modelo}</td>
                    <td>${carro.ano}</td>
                    <td>R$ ${carro.preco.toFixed(2)}</td>
                `;
                tabelaUltimosCarrosBody.appendChild(tr);
            });

        } catch (error) {
            console.error("Erro ao buscar últimos carros:", error);
        }
    }

    // Função para lidar com o envio do formulário de cadastro
    async function cadastrarCarro(event) {
        event.preventDefault();
        mensagem.textContent = '';
        mensagem.className = '';

        const modelo = document.getElementById('inputModelo').value;
        const ano = document.getElementById('inputAno').value;
        const preco = document.getElementById('inputPreco').value;

        const dadosCarro = { modelo, ano: parseInt(ano), preco: parseFloat(preco) };

        // Simulação das credenciais do admin
        const adminUser = adminLogado.nomeUsuario;
        const adminSenha = 'admin123';

        try {
            const url = `${apiBaseUrl}/api/Admin/carros/cadastrar?adminUser=${adminUser}&adminSenha=${adminSenha}`;
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dadosCarro),
            });

            if (response.ok) {
                mensagem.textContent = 'Carro cadastrado com sucesso!';
                mensagem.className = 'mensagem-sucesso';
                formCadastroCarro.reset(); 


                await buscarUltimosCarros();
            } else {
                mensagem.textContent = 'Erro ao cadastrar o carro.';
                mensagem.className = 'mensagem-erro';
            }

        } catch (error) {
            console.error("Erro ao cadastrar carro:", error);
            mensagem.textContent = 'Falha de comunicação com o servidor.';
            mensagem.className = 'mensagem-erro';
        }
    }

    formCadastroCarro.addEventListener('submit', cadastrarCarro);

    buscarUltimosCarros();
});