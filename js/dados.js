/* ==========================================================================
   DADOS DO SITE — THAYNNA LIMA | LASH DESIGN
   --------------------------------------------------------------------------
   Este é o ÚNICO arquivo que precisa ser editado para:
   - alterar preços, nomes ou descrições dos procedimentos;
   - incluir fotos novas na galeria;
   - publicar depoimentos reais de clientes.

   Regras rápidas:
   - "preco" é um número, sem "R$" (ex.: 125). O site formata sozinho.
   - "foto" é opcional. Sem foto, o card aparece em versão tipográfica.
   - Fotos novas: coloque o arquivo na pasta fotos/web/ e informe o nome aqui.
   ========================================================================== */

window.SITE = {
  whatsapp: "5585989179901",
  whatsappExibicao: "(85) 98917-9901",
  instagram: "thaylashdesign__",
  url: "https://thaylashdesign.netlify.app/",

  /* Categorias exibidas nas abas de serviços (na ordem abaixo) */
  categorias: [
    { id: "cilios", nome: "Extensão de cílios" },
    { id: "labios", nome: "Lábios" },
    { id: "sobrancelhas", nome: "Sobrancelhas" },
    { id: "remocao", nome: "Remoção" },
    { id: "adicionais", nome: "Adicionais" }
  ],

  servicos: [
    /* EXTENSÃO DE CÍLIOS */
    { categoria: "cilios", nome: "Volume Brasileiro", preco: 125, foto: "cilios-volume-brasileiro-420.webp",
      descricao: "Volume leve e natural, com fios em formato Y que preenchem o olhar com delicadeza." },
    { categoria: "cilios", nome: "Volume 6D", preco: 140, foto: "cilios-volume-6d-420.webp",
      descricao: "Fios 6D para um olhar mais cheio, intenso e marcante." },
    { categoria: "cilios", nome: "Volume Luxo 5D", preco: 130, foto: "cilios-volume-luxo-5d-420.webp",
      descricao: "Fios 5D para um volume elegante, com acabamento sofisticado." },
    { categoria: "cilios", nome: "Capping 5D", preco: 160, foto: "cilios-capping-5d-420.webp",
      descricao: "Técnica Capping com fios 5D para um olhar volumoso e bem definido." },
    { categoria: "cilios", nome: "Volume Express 5D", preco: 110, foto: "cilios-volume-express-5d-420.webp",
      descricao: "Versão express com fios 5D, para quem busca volume com praticidade." },
    { categoria: "cilios", nome: "Fox", preco: 140, foto: "cilios-fox-420.webp",
      descricao: "Efeito alongado no canto externo, inspirado no olhar fox eyes." },

    /* LÁBIOS */
    { categoria: "labios", nome: "Hidra Gloss", preco: 60, foto: "labios-hidra-gloss-480.webp",
      descricao: "Hidratação labial com efeito gloss, para lábios macios e com brilho." },
    { categoria: "labios", nome: "Micropigmentação Labial", preco: 200, foto: "labios-micropigmentacao-480.webp",
      descricao: "Pigmentação dos lábios para realçar cor e contorno de forma duradoura." },

    /* SOBRANCELHAS */
    { categoria: "sobrancelhas", nome: "Design com henna", preco: 40,
      descricao: "Design exclusivo com mapeamento facial e aplicação de henna premium para realçar o formato natural das sobrancelhas." },
    { categoria: "sobrancelhas", nome: "Design simples", preco: 30,
      descricao: "Limpeza e alinhamento natural dos fios, ideal para manutenção." },
    { categoria: "sobrancelhas", nome: "Brow Lamination", preco: 75,
      descricao: "Efeito lifting e definição total das sobrancelhas. Resultado duradouro e sofisticado." },

    /* REMOÇÃO */
    { categoria: "remocao", nome: "Remoção de outra profissional", preco: 50,
      descricao: "Remoção completa, segura e delicada, preservando os fios naturais." },
    { categoria: "remocao", nome: "Remoção + nova aplicação", preco: 20,
      descricao: "Serviço de remoção seguido da aplicação de um novo design." },
    { categoria: "remocao", nome: "Remoção do próprio trabalho", preco: 40,
      descricao: "Remoção suave para clientes que já realizaram o procedimento comigo." },

    /* ADICIONAIS */
    { categoria: "adicionais", nome: "Buço", preco: 10,
      descricao: "Finalização impecável para um olhar ainda mais limpo e harmonioso." }
  ],

  cursos: [
    { numero: "01", tipo: "Formação", nome: "Curso VIP — Iniciante ao Avançado", duracao: "2 dias",
      descricao: "Formação completa, do zero à técnica avançada. Ideal para quem deseja iniciar uma nova carreira com excelência." },
    { numero: "02", tipo: "Aperfeiçoamento", nome: "Curso VIP — Aperfeiçoamento Avançado", duracao: "1 dia",
      descricao: "Aperfeiçoamento técnico voltado a profissionais já atuantes na área." }
  ],

  /* GALERIA — somente trabalhos reais da profissional.
     "grande" é opcional (versão em alta para a visualização ampliada). */
  galeria: [
    { categoria: "cilios", foto: "cilios-volume-close-420.webp", grande: "cilios-volume-close-900.webp", legenda: "Extensão de cílios — Volume (detalhe do olhar)" },
    { categoria: "cilios", foto: "cilios-resultado-cliente-420.webp", grande: "cilios-resultado-cliente-900.webp", legenda: "Extensão de cílios — Resultado na cliente" },
    { categoria: "cilios", foto: "cilios-volume-brasileiro-420.webp", legenda: "Extensão de cílios — Volume Brasileiro" },
    { categoria: "labios", foto: "labios-hidra-gloss-480.webp", grande: "labios-hidra-gloss-900.webp", legenda: "Lábios — Hidra Gloss" },
    { categoria: "cilios", foto: "cilios-capping-5d-420.webp", legenda: "Extensão de cílios — Capping 5D" },
    { categoria: "cilios", foto: "cilios-volume-6d-420.webp", legenda: "Extensão de cílios — Volume 6D" },
    { categoria: "cilios", foto: "cilios-fox-420.webp", legenda: "Extensão de cílios — Fox" },
    { categoria: "labios", foto: "labios-micropigmentacao-480.webp", grande: "labios-micropigmentacao-900.webp", legenda: "Lábios — Micropigmentação Labial" },
    { categoria: "cilios", foto: "cilios-volume-luxo-5d-420.webp", legenda: "Extensão de cílios — Volume Luxo 5D" },
    { categoria: "cilios", foto: "cilios-volume-express-5d-420.webp", legenda: "Extensão de cílios — Volume Express 5D" }
  ],

  /* DÚVIDAS FREQUENTES — aparecem na seção "Dúvidas" (abre/fecha ao tocar).
     Revise os textos para que reflitam exatamente a forma de trabalho da Thaynna. */
  duvidas: [
    { pergunta: "Como me preparar para a aplicação?",
      resposta: "Venha sem maquiagem nos olhos, com os cílios limpos e sem lentes de contato. O procedimento é feito de olhos fechados e deitada, então é um momento para relaxar." },
    { pergunta: "Quais os cuidados depois da extensão de cílios?",
      resposta: "Evite molhar os cílios nas primeiras 24 horas. Depois, higienize todos os dias com produto próprio, penteie com a escovinha e não use rímel nem demaquilante oleoso. Não puxe nem esfregue os fios e, se possível, durma de barriga para cima." },
    { pergunta: "De quanto em quanto tempo devo fazer manutenção?",
      resposta: "Em geral, a cada 15 a 21 dias, acompanhando o ciclo natural de troca dos seus fios. O melhor intervalo para você é combinado no atendimento." },
    { pergunta: "A extensão estraga os cílios naturais?",
      resposta: "Quando a aplicação respeita a espessura dos seus fios e a remoção é feita por profissional, os cílios naturais são preservados. O que prejudica é puxar ou arrancar as extensões em casa." },
    { pergunta: "Tenho alergia ou sensibilidade nos olhos. Posso fazer?",
      resposta: "Avise antes de agendar para avaliarmos juntas. Se após o procedimento surgir coceira, inchaço, vermelhidão ou lacrimejamento persistente, entre em contato e procure orientação médica." },
    { pergunta: "Como faço para agendar?",
      resposta: "É só tocar em \"Agendar\" no procedimento desejado: o WhatsApp abre com a mensagem pronta e a Thaynna responde com os horários disponíveis." }
  ],

  /* DEPOIMENTOS — preencher SOMENTE com avaliações reais enviadas pela profissional.
     Exemplo de formato (remova as barras // para ativar):
     // { nome: "Nome da cliente", servico: "Volume Brasileiro", texto: "Texto do depoimento." },
     Enquanto a lista estiver vazia, o site mostra um convite elegante ao Instagram. */
  depoimentos: []
};
