# Adivinhe quem sou

Jogo de adivinhação em salas, no navegador. Um jogador é o personagem; os outros perguntam e chutam.

- `index.html`: telas e estilo
- `jogo.js`: salas, regras e conexão (o navegador do administrador guarda a partida)
- `cartas.js`: cartas, dicas, desenhos e comparação de palpites
- `mqtt.min.js`: MQTT.js 5.10.1 (licença MIT)

As mensagens da sala passam por retransmissores MQTT públicos e gratuitos.
