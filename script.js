document.getElementById("consultaForm").addEventListener("submit", async function(event) {
    event.preventDefault();
    
    const tipoConsulta = document.getElementById("consulta").value;
    const valorConsulta = document.getElementById("valor").value.trim();
    
    if (!valorConsulta) {
        alert("Por favor, informe um valor para a consulta.");
        return;
    }

    try {
        let url = `https://www.receitaws.com.br/v1/cnpj/${valorConsulta}`;
        let response = await fetch(url);
        let data = await response.json();

        if (data.status === "ERROR") {
            document.getElementById("resultadoTexto").textContent = "CNPJ não encontrado.";
            document.getElementById("gerarPdf").style.display = "none";
            return;
        }

        let resultado = '';

        switch(tipoConsulta) {
            case 'cnpj':
                resultado = `CNPJ: ${data.cnpj}`;
                break;
            case 'razaoSocial':
                resultado = `Razão Social: ${data.razao_social}`;
                break;
            case 'nomeFantasia':
                resultado = `Nome Fantasia: ${data.fantasia}`;
                break;
            case 'atividade':
                resultado = `Atividade Principal: ${data.atividade_principal[0].text}`;
                break;
            case 'capitalSocial':
                resultado = `Capital Social: ${data.capital_social}`;
                break;
            case 'endereco':
                resultado = `Endereço: ${data.logradouro}, ${data.numero}, ${data.bairro}, ${data.municipio} - ${data.uf}`;
                break;
            case 'telefone':
                resultado = `Telefone: ${data.telefone}`;
                break;
            default:
                resultado = "Selecione uma opção válida.";
                break;
        }

        document.getElementById("resultadoTexto").textContent = resultado;
        document.getElementById("gerarPdf").style.display = "inline-block";

        document.getElementById("gerarPdf").addEventListener("click", function() {
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();
            doc.text(20, 20, resultado);
            doc.save('consulta_cnpj.pdf');
        });

    } catch (error) {
        document.getElementById("resultadoTexto").textContent = "Erro ao consultar o CNPJ. Tente novamente.";
        document.getElementById("gerarPdf").style.display = "none";
    }
});