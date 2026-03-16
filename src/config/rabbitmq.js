const amqp = require('amqplib');

let connection;
let channel;

async function getChannel() {
  if (channel) {
    return channel;
  }

  const rabbitmqUrl = process.env.RABBITMQ_URL;
  const queueName = process.env.QUEUE_NAME;

  connection = await amqp.connect(rabbitmqUrl);
  channel = await connection.createChannel();

  await channel.assertQueue(queueName, {
    durable: true,
  });

  return channel;
}

async function closeConnection() {
  if (channel) {
    await channel.close();
    channel = null;
  }

  if (connection) {
    await connection.close();
    connection = null;
  }
}

module.exports = {
  getChannel,
  closeConnection,
};