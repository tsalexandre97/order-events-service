const { getChannel } = require('../config/rabbitmq');

async function publishOrderCreated(order) {
  const channel = await getChannel();
  const queueName = process.env.QUEUE_NAME;

  const payload = Buffer.from(JSON.stringify(order));

  channel.sendToQueue(queueName, payload, {
    persistent: true,
    contentType: 'application/json',
  });
}

module.exports = {
  publishOrderCreated,
};