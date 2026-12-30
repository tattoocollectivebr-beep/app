// Configuração do aplicativo Tattoo Collective.
// Tudo o que muda com frequência fica aqui: campanhas, datas especiais, serviços, profissionais e agenda.
// Datas sempre no formato 'AAAA-MM-DD'. Uma campanha some sozinha depois da data em "ate".
const CONFIG={

  // Cards do topo da tela inicial, na ordem em que aparecem.
  campanhas:[
    {titulo:'Flash Tattoo', quando:'17 de janeiro', texto:'Um flash a partir de R$ 150 ou dois por R$ 250.',
      botao:'Garantir meu flash', destino:'flash', imagem:'campanhas/flash.webp', fundo:'#ff6a45', letra:'#23100a', ate:'2027-01-17'},
    {titulo:'Laser Day', quando:'10 de janeiro', texto:'Remoção de tatuagens com sessões a partir de R$ 200.',
      botao:'Agendar remoção', destino:'laser', imagem:'campanhas/laser.webp', fundo:'#17301f', letra:'#f4f1ea', ate:'2027-01-10'},
    // Destino com barra abre uma página própria, dentro da pasta com esse nome.
    {titulo:'Minha primeira tatuagem', quando:'Novo', texto:'Simule no corpo.',
      botao:'Começar', destino:'primeira-tatuagem/', imagem:'campanhas/primeira.webp', fundo:'#110e0c', letra:'#ecdccb'},
  ],

  // Flash day. "fim" é a hora de encerrar: o último horário fica um "intervalo" (em minutos) antes. Horários, separados por profissional.
  // Para fechar um horário: fechados:{dhuann:['8h', '8h30'], gui:[]}
  flash:{data:'2027-01-17', preco:150, inicio:'08:00', fim:'17:00', intervalo:30,
    profissionais:['dhuann', 'gui'], fechados:{dhuann:[], gui:[]},
    opcoes:[
      {id:'1', nome:'1 flash', texto:'Até 6 cm', valor:150, aPartir:true, qtd:1},
      {id:'2', nome:'2 flashes', texto:'Até 6 cm cada um', valor:250, qtd:2},
      {id:'maior', nome:'1 tatuagem maior', texto:'Trabalhos que custam em média R$ 400', valor:250, qtd:1},
    ]},

  // Laser Day das 9h às 16h (16h encerra). "horas" são todos os horários. Os que estão em "fechados" aparecem apagados, sem poder marcar. Vazio: o cliente envia o pedido e o horário é combinado no WhatsApp.
  laser:{data:'2027-01-10', preco:200, profissional:'dhuann', horas:['9h', '9h30', '10h', '10h30', '11h', '11h30', '12h', '12h30', '13h', '13h30', '14h', '14h30', '15h', '15h30'], fechados:['10h', '10h30', '14h30', '15h'],
    // Sinal para reservar. Depois da data em "pagamentoAte" o botão de pagar some e o cliente recebe o link pelo WhatsApp: para renovar, troque o link e a data.
    sinal:80, pagamento:'https://checkout.nubank.com.br/lZqZVpRPMda6q6nc', pagamentoAte:'2026-12-30'},

  // Imagem do sol que gira no botão "Quer ganhar um desconto?" dos orçamentos. Vazio: usa o desenho padrão.
  logoSol:'sol.webp',

  // Link de pagamento reutilizável do sinal de R$ 50, se houver. Cobrança individual vai no arquivo do orçamento, em "pagamento" e "pagamentoAte". Vazio: o cliente pede os dados do Pix no WhatsApp.
  pagamentoSinal:{dhuann:'', gui:''},

  // Títulos de cada atendimento. O laser tem fluxo próprio, separado da tatuagem.
  servicos:[
    {id:'tattoo', nome:'Agendar tatuagem ou pedir orçamento'},
    {id:'laserday', nome:'Laser Day'},
    {id:'laser', nome:'Avaliação de laser'},
  ],

  profissionais:{
    dhuann:{n:'Dhuann Rosembach', s:'Botânica, fineline, restauração e autorais', b:'Peças de alta complexidade que unem técnica clássica e estética contemporânea.',
      z:'5511954197747', i:'dhuann.tattoo', p:'/portfolio-dhuann-rosembach', foto:'fotos/dhuann.jpg'},
    gui:{n:'Gui Afonso', s:'Realismo, micro realismo e autorais', b:'Especialista em realismo e micro realismo, também com trabalhos autorais.',
      z:'5511983916160', i:'guiafonso.tattoo', p:'/portfolio-gui-afonso', foto:'fotos/gui.jpg'},
  },

  // Só aparece para o cliente o que estiver em "abertos" e não estiver em "fechados".
  // Para fechar um horário: fechados:{'2027-01-07':['15h']}. "max" é o limite de clientes por dia (0 = sem limite).
  agenda:{
    dhuann:{horas:['10h', '15h', '18h30'], max:2, fechados:{'2027-01-06':['10h', '15h'], '2027-01-07':['10h', '15h', '18h30'], '2027-01-09':['10h', '15h'], '2027-01-13':['10h'], '2027-01-15':['18h30'], '2027-01-16':['15h']}, abertos:{
      '2027-01-06':['10h', '15h'],
      '2027-01-07':['10h', '15h', '18h30'],
      '2027-01-08':['10h', '15h', '18h30'],
      '2027-01-09':['10h', '15h'],
      '2027-01-11':['10h', '15h', '18h30'],
      '2027-01-12':['10h', '15h', '18h30'],
      '2027-01-13':['10h', '15h', '18h30'],
      '2027-01-14':['10h', '15h', '18h30'],
      '2027-01-15':['10h', '15h', '18h30'],
      '2027-01-16':['15h'],
      '2027-01-19':['10h', '15h', '18h30'],
      '2027-01-26':['15h', '18h30'],
      '2027-01-27':['15h', '18h30'],
      '2027-01-28':['15h', '18h30'],
      '2027-01-29':['15h', '18h30'],
      '2027-01-30':['15h'],
    }},
    gui:{horas:['10h', '15h', '18h30'], max:0, fechados:{}, abertos:{
      '2027-01-02':['10h', '15h', '18h30'],
      '2027-01-03':['10h', '15h', '18h30'],
      '2027-01-04':['10h', '15h', '18h30'],
      '2027-01-06':['10h', '15h', '18h30'],
      '2027-01-07':['10h', '15h', '18h30'],
      '2027-01-08':['10h', '15h', '18h30'],
      '2027-01-09':['10h', '15h', '18h30'],
      '2027-01-10':['10h', '15h', '18h30'],
      '2027-01-11':['10h', '15h', '18h30'],
      '2027-01-12':['10h', '15h', '18h30'],
      '2027-01-13':['10h', '15h', '18h30'],
      '2027-01-14':['10h', '15h', '18h30'],
      '2027-01-15':['10h', '15h', '18h30'],
      '2027-01-18':['10h', '15h', '18h30'],
      '2027-01-19':['10h', '15h', '18h30'],
      '2027-01-20':['10h', '15h', '18h30'],
      '2027-01-21':['10h', '15h', '18h30'],
      '2027-01-22':['10h', '15h', '18h30'],
      '2027-01-23':['10h', '15h', '18h30'],
      '2027-01-24':['10h', '15h', '18h30'],
      '2027-01-25':['10h', '15h', '18h30'],
      '2027-01-26':['10h', '15h', '18h30'],
      '2027-01-27':['10h', '15h', '18h30'],
      '2027-01-28':['10h', '15h', '18h30'],
      '2027-01-29':['10h', '15h', '18h30'],
      '2027-01-30':['10h', '15h', '18h30'],
      '2027-01-31':['10h', '15h', '18h30'],
    }},
  },
};
