// Estado global da aplicação
const AppState = {
    pontos: 0,
    nivel: 1,
    conquistas: [],
    simulacaoAtiva: false,
    trilhaAtual: '',
    perguntaAtual: 0,
    perguntasSimulacao: [],
    respostasUsuario: [],
    feedbackHistorico: [],
    configAcessibilidade: {
        libras: false,
        narracao: false,
        neurodivergente: false,
        altoContraste: false
    }
};

// Base de dados de perguntas por trilha profissional
const BaseDadosPerguntas = {
    vendas: {
        iniciante: [
            "Conte-me sobre uma situação em que você teve que convencer alguém de algo importante.",
            "Como você lidaria com um cliente que está hesitante em fazer uma compra?",
            "Descreva suas principais qualidades que te tornam um bom vendedor."
        ],
        intermediario: [
            "Fale sobre uma experiência em que você superou uma meta de vendas difícil.",
            "Como você lida com objeções de clientes que questionam o preço do produto?",
            "Descreva seu processo de vendas, do primeiro contato ao fechamento."
        ],
        avancado: [
            "Como você desenvolveria uma estratégia de vendas para um produto completamente novo no mercado?",
            "Conte sobre uma situação em que você perdeu uma venda importante e o que aprendeu com isso.",
            "Como você construiria relacionamentos de longo prazo com clientes corporativos?"
        ]
    },
    administrativo: {
        iniciante: [
            "Como você organiza suas tarefas diárias para garantir produtividade?",
            "Descreva uma situação em que você teve que trabalhar com prazos apertados.",
            "Qual sua experiência com softwares de escritório como Excel e Word?"
        ],
        intermediario: [
            "Descreva uma situação em que você teve que resolver um problema complexo no ambiente de trabalho.",
            "Como você lidaria com múltiplas prioridades conflitantes?",
            "Qual sua experiência com softwares de gestão e planilhas eletrônicas avançadas?"
        ],
        avancado: [
            "Como você implementaria um novo processo administrativo em uma empresa?",
            "Descreva uma situação em que você teve que liderar uma equipe em um projeto administrativo.",
            "Como você garantiria a conformidade com regulamentações em processos administrativos?"
        ]
    }
};

// Templates de feedback baseados em análise de resposta
const TemplatesFeedback = {
    positivo: [
        "Excelente estruturação da resposta! Você demonstrou clareza e organização.",
        "Muito boa a forma como você contextualizou sua experiência.",
        "Parabéns pela objetividade e foco nos resultados."
    ],
    neutro: [
        "Sua resposta está no caminho certo, mas pode ser aprimorada.",
        "Boa base de resposta, com espaço para mais detalhes.",
        "Resposta adequada, mas pode ser mais específica."
    ],
    melhorar: [
        "Sua resposta precisa de mais estrutura e exemplos concretos.",
        "Tente ser mais específico e fornecer mais detalhes.",
        "Considere usar a técnica STAR para organizar melhor sua resposta."
    ]
};

// Sistema de análise de resposta (simulado)
class AnalisadorResposta {
    static analisar(resposta) {
        const palavras = resposta.trim().split(/\s+/).length;
        const temExemplos = /exemplo|situação|experiência|caso|vez que/i.test(resposta);
        const temResultados = /resultado|consegui|alcancei|melhorou|aumentou/i.test(resposta);
        const temEstrutura = /primeiro|segundo|então|depois|finalmente/i.test(resposta);
        
        let pontuacao = 0;
        let categoria = 'melhorar';
        
        // Análise de comprimento
        if (palavras >= 50) pontuacao += 20;
        else if (palavras >= 30) pontuacao += 15;
        else if (palavras >= 15) pontuacao += 10;
        
        // Análise de conteúdo
        if (temExemplos) pontuacao += 25;
        if (temResultados) pontuacao += 25;
        if (temEstrutura) pontuacao += 15;
        
        // Análise de palavras-chave positivas
        const palavrasPositivas = /responsabilidade|liderança|equipe|desafio|solução|inovação|eficiência/gi;
        const matchesPositivas = resposta.match(palavrasPositivas);
        if (matchesPositivas) pontuacao += matchesPositivas.length * 5;
        
        // Determinar categoria
        if (pontuacao >= 70) categoria = 'positivo';
        else if (pontuacao >= 40) categoria = 'neutro';
        
        return {
            pontuacao,
            categoria,
            palavras,
            temExemplos,
            temResultados,
            temEstrutura,
            metricas: {
                tomVoz: Math.min(100, 60 + pontuacao * 0.4),
                pausas: Math.max(5, 20 - Math.floor(pontuacao * 0.15)),
                tempoResposta: Math.max(20, 60 - pontuacao * 0.3),
                seguranca: Math.min(100, 50 + pontuacao * 0.5)
            }
        };
    }
    
    static gerarFeedback(analise) {
        const feedback = TemplatesFeedback[analise.categoria][
            Math.floor(Math.random() * TemplatesFeedback[analise.categoria].length)
        ];
        
        let pontosFortes = [];
        let pontosMelhoria = [];
        let recomendacoes = [];
        
        // Pontos fortes baseados na análise
        if (analise.temExemplos) {
            pontosFortes.push("Uso de exemplos concretos para ilustrar pontos");
        }
        if (analise.temResultados) {
            pontosFortes.push("Foco em resultados e conquistas");
        }
        if (analise.temEstrutura) {
            pontosFortes.push("Boa estruturação e organização da resposta");
        }
        if (analise.palavras >= 50) {
            pontosFortes.push("Resposta completa e detalhada");
        }
        
        // Pontos de melhoria
        if (!analise.temExemplos) {
            pontosMelhoria.push("Incluir mais exemplos específicos e situações reais");
        }
        if (!analise.temResultados) {
            pontosMelhoria.push("Destacar mais os resultados e impactos alcançados");
        }
        if (analise.palavras < 30) {
            pontosMelhoria.push("Expandir a resposta com mais detalhes e contexto");
        }
        if (!analise.temEstrutura) {
            pontosMelhoria.push("Melhorar a estruturação e sequência lógica da resposta");
        }
        
        // Recomendações
        recomendacoes.push("Use a técnica STAR (Situação, Tarefa, Ação, Resultado) para estruturar suas respostas");
        recomendacoes.push("Pratique contar histórias que demonstrem suas competências");
        recomendacoes.push("Prepare exemplos específicos para diferentes tipos de perguntas");
        
        return {
            feedback,
            pontosFortes: pontosFortes.length > 0 ? pontosFortes : ["Você está no caminho certo, continue praticando!"],
            pontosMelhoria: pontosMelhoria.length > 0 ? pontosMelhoria : ["Continue desenvolvendo suas respostas"],
            recomendacoes: recomendacoes.slice(0, 2) // Limitar a 2 recomendações
        };
    }
}

// Sistema de gamificação
class SistemaGamificacao {
    static calcularPontos(analise) {
        let pontos = Math.floor(analise.pontuacao * 0.5); // Base de pontos
        
        // Bônus por qualidade
        if (analise.categoria === 'positivo') pontos += 15;
        else if (analise.categoria === 'neutro') pontos += 10;
        else pontos += 5;
        
        return Math.max(5, pontos); // Mínimo de 5 pontos
    }
    
    static verificarConquistas(pontos, perguntasRespondidas) {
        const novasConquistas = [];
        
        if (pontos >= 30 && !AppState.conquistas.includes('primeira_conquista')) {
            novasConquistas.push({
                id: 'primeira_conquista',
                titulo: '🌟 Primeira Conquista!',
                descricao: 'Você ganhou seus primeiros 30 pontos!'
            });
        }
        
        if (pontos >= 100 && !AppState.conquistas.includes('centuriao')) {
            novasConquistas.push({
                id: 'centuriao',
                titulo: '💯 Centurião!',
                descricao: 'Você alcançou 100 pontos!'
            });
        }
        
        if (perguntasRespondidas >= 10 && !AppState.conquistas.includes('persistente')) {
            novasConquistas.push({
                id: 'persistente',
                titulo: '🔥 Persistente!',
                descricao: 'Você respondeu 10 perguntas!'
            });
        }
        
        return novasConquistas;
    }
    
    static calcularNivel(pontos) {
        return Math.floor(pontos / 50) + 1;
    }
}

// Sistema de adaptação de IA
class SistemaAdaptacao {
    static determinarNivel(respostasAnteriores) {
        if (respostasAnteriores.length === 0) return 'iniciante';
        
        const mediaQualidade = respostasAnteriores.reduce((acc, resp) => acc + resp.analise.pontuacao, 0) / respostasAnteriores.length;
        
        if (mediaQualidade >= 70) return 'avancado';
        else if (mediaQualidade >= 40) return 'intermediario';
        else return 'iniciante';
    }
    
    static selecionarProximaPergunta(trilha, nivel, perguntasJaFeitas) {
        const perguntasDisponiveis = BaseDadosPerguntas[trilha][nivel].filter(
            pergunta => !perguntasJaFeitas.includes(pergunta)
        );
        
        if (perguntasDisponiveis.length === 0) {
            // Se não há mais perguntas no nível atual, tenta o próximo nível
            const proximoNivel = nivel === 'iniciante' ? 'intermediario' : 'avancado';
            if (BaseDadosPerguntas[trilha][proximoNivel]) {
                return BaseDadosPerguntas[trilha][proximoNivel][0];
            }
            return null;
        }
        
        return perguntasDisponiveis[Math.floor(Math.random() * perguntasDisponiveis.length)];
    }
}

// Inicialização da aplicação
document.addEventListener('DOMContentLoaded', () => {
    inicializarEventListeners();
    carregarEstadoSalvo();
    atualizarInterface();
});

function inicializarEventListeners() {
    // Simulação de entrevistas
    document.getElementById('iniciar-simulacao').addEventListener('click', iniciarSimulacao);
    document.getElementById('enviar-resposta').addEventListener('click', enviarResposta);
    
    // Comunidade
    document.getElementById('publicar-post').addEventListener('click', publicarPost);
    
    // Acessibilidade
    document.getElementById('toggle-libras').addEventListener('click', () => toggleAcessibilidade('libras'));
    document.getElementById('toggle-narracao').addEventListener('click', () => toggleAcessibilidade('narracao'));
    document.getElementById('toggle-neurodivergente').addEventListener('click', () => toggleAcessibilidade('neurodivergente'));
    document.getElementById('toggle-alto-contraste').addEventListener('click', () => toggleAcessibilidade('altoContraste'));
    
    // Navegação suave
    document.querySelectorAll('nav a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

function iniciarSimulacao() {
    const trilha = document.getElementById('trilha-profissional').value;
    
    if (!trilha) {
        alert('Por favor, selecione uma trilha profissional antes de iniciar.');
        return;
    }
    
    AppState.simulacaoAtiva = true;
    AppState.trilhaAtual = trilha;
    AppState.perguntaAtual = 0;
    AppState.perguntasSimulacao = [];
    AppState.respostasUsuario = [];
    
    // Determinar nível inicial
    const nivel = SistemaAdaptacao.determinarNivel(AppState.respostasUsuario);
    
    // Selecionar primeira pergunta
    const primeiraPergunta = SistemaAdaptacao.selecionarProximaPergunta(trilha, nivel, []);
    AppState.perguntasSimulacao.push(primeiraPergunta);
    
    // Atualizar interface
    document.getElementById('pergunta-texto').textContent = primeiraPergunta;
    document.getElementById('pergunta-ia').style.display = 'block';
    document.getElementById('area-resposta').style.display = 'block';
    document.getElementById('progresso-simulacao').style.display = 'block';
    document.getElementById('resposta-usuario').value = '';
    document.getElementById('enviar-resposta').disabled = false;
    
    atualizarProgresso();
    
    // Limpar feedback anterior
    document.getElementById('feedback-container').style.display = 'none';
    document.getElementById('analise-voz').style.display = 'none';
    
    // Scroll para a pergunta
    document.getElementById('pergunta-ia').scrollIntoView({ behavior: 'smooth' });
    
    alert(`Simulação iniciada para a trilha ${trilha}! Responda à primeira pergunta com calma e detalhes.`);
}

function enviarResposta() {
    const resposta = document.getElementById('resposta-usuario').value.trim();
    
    if (resposta === '') {
        alert('Por favor, digite sua resposta antes de enviar.');
        return;
    }
    
    // Analisar resposta
    const analise = AnalisadorResposta.analisar(resposta);
    const feedbackData = AnalisadorResposta.gerarFeedback(analise);
    
    // Salvar resposta
    AppState.respostasUsuario.push({
        pergunta: AppState.perguntasSimulacao[AppState.perguntaAtual],
        resposta,
        analise,
        feedback: feedbackData
    });
    
    // Calcular e adicionar pontos
    const pontosGanhos = SistemaGamificacao.calcularPontos(analise);
    AppState.pontos += pontosGanhos;
    
    // Verificar conquistas
    const novasConquistas = SistemaGamificacao.verificarConquistas(AppState.pontos, AppState.respostasUsuario.length);
    novasConquistas.forEach(conquista => {
        if (!AppState.conquistas.includes(conquista.id)) {
            AppState.conquistas.push(conquista.id);
            mostrarConquista(conquista);
        }
    });
    
    // Atualizar nível
    AppState.nivel = SistemaGamificacao.calcularNivel(AppState.pontos);
    
    // Mostrar feedback
    mostrarFeedback(feedbackData, analise, pontosGanhos);
    
    // Preparar próxima pergunta
    AppState.perguntaAtual++;
    
    if (AppState.perguntaAtual < 3) { // Máximo de 3 perguntas por simulação
        // Determinar nível adaptativo
        const novoNivel = SistemaAdaptacao.determinarNivel(AppState.respostasUsuario);
        const proximaPergunta = SistemaAdaptacao.selecionarProximaPergunta(
            AppState.trilhaAtual, 
            novoNivel, 
            AppState.perguntasSimulacao
        );
        
        if (proximaPergunta) {
            AppState.perguntasSimulacao.push(proximaPergunta);
            
            setTimeout(() => {
                document.getElementById('pergunta-texto').textContent = proximaPergunta;
                document.getElementById('resposta-usuario').value = '';
                atualizarProgresso();
                document.getElementById('pergunta-ia').scrollIntoView({ behavior: 'smooth' });
            }, 3000);
        } else {
            finalizarSimulacao();
        }
    } else {
        finalizarSimulacao();
    }
    
    // Atualizar interface geral
    atualizarInterface();
    salvarEstado();
}

function mostrarFeedback(feedbackData, analise, pontosGanhos) {
    // Feedback principal
    document.getElementById('feedback-texto').innerHTML = `
        <strong>Feedback:</strong> ${feedbackData.feedback}<br>
        <strong>Pontos ganhos:</strong> +${pontosGanhos} pontos
    `;
    
    // Pontos fortes
    document.getElementById('pontos-fortes').innerHTML = `
        <strong>Pontos Fortes:</strong><br>
        ${feedbackData.pontosFortes.map(ponto => `• ${ponto}`).join('<br>')}
    `;
    
    // Pontos de melhoria
    document.getElementById('pontos-melhoria').innerHTML = `
        <strong>Pontos de Melhoria:</strong><br>
        ${feedbackData.pontosMelhoria.map(ponto => `• ${ponto}`).join('<br>')}
    `;
    
    // Recomendações
    document.getElementById('recomendacoes').innerHTML = `
        <strong>Recomendações:</strong><br>
        ${feedbackData.recomendacoes.map(rec => `• ${rec}`).join('<br>')}
    `;
    
    // Análise de voz simulada
    document.getElementById('tom-voz').textContent = `${Math.round(analise.metricas.tomVoz)}%`;
    document.getElementById('pausas').textContent = analise.metricas.pausas;
    document.getElementById('tempo-resposta').textContent = `${Math.round(analise.metricas.tempoResposta)}s`;
    document.getElementById('seguranca').textContent = `${Math.round(analise.metricas.seguranca)}%`;
    
    // Mostrar seções
    document.getElementById('feedback-container').style.display = 'block';
    document.getElementById('analise-voz').style.display = 'block';
    
    // Scroll para feedback
    setTimeout(() => {
        document.getElementById('feedback').scrollIntoView({ behavior: 'smooth' });
    }, 500);
}

function mostrarConquista(conquista) {
    // Criar elemento de notificação
    const notificacao = document.createElement('div');
    notificacao.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, var(--accent-color), #d97706);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: var(--border-radius);
        box-shadow: var(--shadow-large);
        z-index: 1000;
        animation: slideInRight 0.5s ease-out;
        max-width: 300px;
    `;
    
    notificacao.innerHTML = `
        <div style="font-weight: 700; margin-bottom: 0.5rem;">${conquista.titulo}</div>
        <div style="font-size: 0.9rem;">${conquista.descricao}</div>
    `;
    
    document.body.appendChild(notificacao);
    
    // Remover após 5 segundos
    setTimeout(() => {
        notificacao.style.animation = 'slideOutRight 0.5s ease-out';
        setTimeout(() => {
            document.body.removeChild(notificacao);
        }, 500);
    }, 5000);
    
    // Atualizar seção de conquistas
    atualizarConquistas();
}

function atualizarConquistas() {
    const conquistasDiv = document.getElementById('conquistas');
    
    if (AppState.conquistas.length === 0) {
        conquistasDiv.innerHTML = '<div style="text-align: center; color: var(--text-secondary);">Nenhuma conquista ainda. Complete sua primeira simulação!</div>';
        return;
    }
    
    const conquistasDetalhes = {
        'primeira_conquista': { titulo: '🌟 Primeira Conquista!', descricao: 'Primeiros 30 pontos' },
        'centuriao': { titulo: '💯 Centurião!', descricao: '100 pontos alcançados' },
        'persistente': { titulo: '🔥 Persistente!', descricao: '10 perguntas respondidas' }
    };
    
    conquistasDiv.innerHTML = AppState.conquistas.map(id => {
        const conquista = conquistasDetalhes[id];
        return `
            <div style="display: inline-block; margin: 0.5rem; padding: 1rem; background: linear-gradient(135deg, #fef3c7, #fde68a); border: 2px solid var(--accent-color); border-radius: var(--border-radius); text-align: center;">
                <div style="font-weight: 700;">${conquista.titulo}</div>
                <div style="font-size: 0.9rem; margin-top: 0.25rem;">${conquista.descricao}</div>
            </div>
        `;
    }).join('');
}

function atualizarProgresso() {
    document.getElementById('pergunta-atual').textContent = AppState.perguntaAtual + 1;
    document.getElementById('total-perguntas').textContent = '3';
}

function finalizarSimulacao() {
    AppState.simulacaoAtiva = false;
    
    document.getElementById('pergunta-ia').innerHTML = `
        <strong>🎉 Simulação Concluída!</strong><br>
        Parabéns! Você completou todas as perguntas desta simulação. 
        Confira seu feedback detalhado abaixo e continue praticando para melhorar ainda mais!
    `;
    
    document.getElementById('area-resposta').style.display = 'none';
    document.getElementById('progresso-simulacao').style.display = 'none';
    
    // Mostrar resumo da simulação
    setTimeout(() => {
        alert(`Simulação finalizada! 
        
Resumo da sua performance:
• Perguntas respondidas: ${AppState.respostasUsuario.length}
• Pontos ganhos nesta sessão: ${AppState.respostasUsuario.slice(-3).reduce((acc, resp) => acc + SistemaGamificacao.calcularPontos(resp.analise), 0)}
• Total de pontos: ${AppState.pontos}
• Nível atual: ${AppState.nivel}

Continue praticando para melhorar suas habilidades!`);
    }, 1000);
}

function publicarPost() {
    const novoPost = document.getElementById('novo-post').value.trim();
    
    if (novoPost === '') {
        alert('Por favor, digite algo para publicar.');
        return;
    }
    
    const postElement = document.createElement('div');
    postElement.classList.add('post');
    postElement.innerHTML = `
        <p><strong>Você:</strong> ${novoPost}</p>
        <small>${new Date().toLocaleString('pt-BR')}</small>
    `;
    
    document.getElementById('posts').prepend(postElement);
    document.getElementById('novo-post').value = '';
    
    // Simular resposta da comunidade (opcional)
    setTimeout(() => {
        const respostasAutomaticas = [
            "Ótima pergunta! Também tenho interesse nesse tópico.",
            "Obrigado por compartilhar sua experiência!",
            "Isso me ajudou muito, valeu!",
            "Excelente dica, vou aplicar na minha próxima entrevista."
        ];
        
        const respostaAleatoria = respostasAutomaticas[Math.floor(Math.random() * respostasAutomaticas.length)];
        const respostaElement = document.createElement('div');
        respostaElement.classList.add('post');
        respostaElement.innerHTML = `
            <p><strong>Membro da Comunidade:</strong> ${respostaAleatoria}</p>
            <small>${new Date().toLocaleString('pt-BR')}</small>
        `;
        
        document.getElementById('posts').prepend(respostaElement);
    }, Math.random() * 10000 + 5000); // Entre 5-15 segundos
}

function toggleAcessibilidade(tipo) {
    AppState.configAcessibilidade[tipo] = !AppState.configAcessibilidade[tipo];
    
    const mensagens = {
        libras: AppState.configAcessibilidade.libras ? 'Suporte a Libras ativado!' : 'Suporte a Libras desativado.',
        narracao: AppState.configAcessibilidade.narracao ? 'Modo Narrado ativado!' : 'Modo Narrado desativado.',
        neurodivergente: AppState.configAcessibilidade.neurodivergente ? 'Interface adaptada ativada!' : 'Interface padrão restaurada.',
        altoContraste: AppState.configAcessibilidade.altoContraste ? 'Alto contraste ativado!' : 'Contraste padrão restaurado.'
    };
    
    alert(mensagens[tipo]);
    
    // Aplicar mudanças visuais (simuladas)
    if (tipo === 'altoContraste') {
        document.body.classList.toggle('alto-contraste', AppState.configAcessibilidade.altoContraste);
    }
    
    if (tipo === 'neurodivergente') {
        document.body.classList.toggle('neurodivergente', AppState.configAcessibilidade.neurodivergente);
    }
    
    salvarEstado();
}

function atualizarInterface() {
    // Atualizar pontos e nível
    document.getElementById('pontos').textContent = AppState.pontos;
    document.getElementById('nivel').textContent = AppState.nivel;
    
    // Atualizar conquistas
    atualizarConquistas();
}

function salvarEstado() {
    try {
        localStorage.setItem('treena-app-state', JSON.stringify(AppState));
    } catch (e) {
        console.log('Não foi possível salvar o estado da aplicação');
    }
}

function carregarEstadoSalvo() {
    try {
        const estadoSalvo = localStorage.getItem('treena-app-state');
        if (estadoSalvo) {
            const estado = JSON.parse(estadoSalvo);
            Object.assign(AppState, estado);
        }
    } catch (e) {
        console.log('Não foi possível carregar o estado salvo da aplicação');
    }
}

// Adicionar estilos CSS para acessibilidade via JavaScript
const estilosAcessibilidade = document.createElement('style');
estilosAcessibilidade.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .alto-contraste {
        filter: contrast(150%) brightness(120%);
    }
    
    .neurodivergente {
        font-size: 1.1em;
        line-height: 1.8;
    }
    
    .neurodivergente button, .neurodivergente select, .neurodivergente textarea {
        font-size: 1.1em;
        padding: 1rem;
    }
`;

document.head.appendChild(estilosAcessibilidade);


