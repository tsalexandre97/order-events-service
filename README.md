# order-events-service

A small event-driven backend built with Node.js, Express and RabbitMQ.

The application exposes an HTTP API to receive orders and publishes an event to a queue. A separate worker consumes that event asynchronously and simulates order processing.

## Overview

This project was created to demonstrate a simple messaging flow using RabbitMQ in a service-oriented backend.

Main responsibilities:

- receive order creation requests through HTTP
- validate the request payload
- publish an `order created` event to a RabbitMQ queue
- consume the event in a worker process
- process the message asynchronously

## Architecture

The system is split into two runtime parts:

1. **API service**
   - exposes REST endpoints
   - accepts order payloads
   - publishes messages to RabbitMQ

2. **Worker**
   - listens to the configured queue
   - consumes messages one by one
   - simulates processing logic
   - acknowledges messages after successful processing

## Project structure

```text
order-events-service/
├── src/
│   ├── config/
│   │   └── rabbitmq.js
│   ├── routes/
│   │   └── orders.js
│   ├── services/
│   │   └── orderPublisher.js
│   ├── app.js
│   ├── server.js
│   └── worker.js
├── .env.example
├── .gitignore
├── docker-compose.yml
├── package.json
└── README.md
