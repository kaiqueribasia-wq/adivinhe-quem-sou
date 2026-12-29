# Adivinhe quem sou

Jogo de adivinhação em salas, no navegador. Na sua vez, só os amigos veem quem você é; você pergunta até descobrir. Acertou, ganha 1 ponto; errou, passa a vez.

- `index.html`: telas e estilo
- `jogo.js`: salas, regras e conexão (o navegador do administrador guarda a partida)
- `cartas.js`: cartas, dicas e desenhos
- `mqtt.min.js`: MQTT.js 5.10.1 (licença MIT)

As mensagens da sala passam por retransmissores MQTT públicos e gratuitos.
