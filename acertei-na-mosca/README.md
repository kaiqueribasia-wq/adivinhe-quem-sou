# Acertei na Mosca: palpites e placar

Acompanha o jogo de cartas físico. Cada pessoa entra na sala com o próprio celular e envia o palpite; o leitor da carta digita a resposta certa e o app soma os pontos.

- `index.html`: telas e estilo
- `jogo.js`: salas, regras e conexão (o navegador de quem criou a sala guarda a partida)
- `mqtt.min.js`: MQTT.js 5.10.1 (licença MIT)

As mensagens passam, cifradas com o código da sala, por retransmissores MQTT públicos. Os palpites só são enviados aos outros jogadores depois da revelação.
