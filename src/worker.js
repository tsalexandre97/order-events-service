require('dotenv').config();

const { getChannel } = require('./config/rabbitmq');

async function startWorker() {
  const queueName = process.env.QUEUE_NAME;
  const channel = await getChannel();

  channel.prefetch(1);

  console.log(`Worker listening on queue: ${queueName}`);

  channel.consume(queueName, async (message) => {
    if (!message) {
      return;
    }

    try {
      const order = JSON.parse(message.content.toString());

      console.log('Processing order:', order.id);
      console.log('Customer:', order.customerName);
      console.log('Items:', order.items);

      await new Promise((resolve) => setTimeout(resolve, 1000));

      console.log(`Order ${order.id} processed successfully`);
      channel.ack(message);
    } catch (error) {
      console.error('Failed to process message:', error.message);
      channel.nack(message, false, false);
    }
  });
}

startWorker().catch((error) => {
  console.error('Worker startup error:', error.message);
  process.exit(1);
});