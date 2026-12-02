const {
  F1TelemetryClient,
  constants,
} = require('@racehub-io/f1-telemetry-client');
const {PACKETS} = constants;
const client = new F1TelemetryClient({port: 20777});

client.on(PACKETS.carTelemetry, (packet, sender) => {
  console.log(packet.m_carTelemetryData);
  console.log(sender?.address, sender?.port);
});

client.on('raw', ({packetID, packetData, message}, sender) => {
  console.log(packetID, packetData.data, message.length, sender?.address);
});

client.on('error', (error, message, sender) => {
  console.error(error.message, message?.length, sender?.address);
});

client.start();
process.once('SIGINT', () => client.stop());

//https://github.com/racehub-io/f1-telemetry-client/blob/master/README.md

function Parser() {

}
function carTelemetry() {
    
}