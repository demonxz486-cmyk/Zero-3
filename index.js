const { Telegraf } = require('telegraf');
const http = require('http');
const fs = require('fs');
const path = require('path');

const token = process.env.BOT_TOKEN;
if (!token) {
  console.error('BOT_TOKEN is missing!');
  process.exit(1);
}

const bot = new Telegraf(token);
const WEB_APP_URL = process.env.WEB_APP_URL || '';

bot.start((ctx) => {
  ctx.replyWithMarkdownV2('🧟 *Битва за Сад: Кооп Режим*\n\nЗащищай свой огород вместе с друзьями! Чем выше волна, тем больше и сложнее становится поле.', {
    reply_markup: {
      inline_keyboard: [
        [{ text: '🚀 Играть в Mini App', web_app: { url: WEB_APP_URL } }]
      ]
    }
  });
});

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    const filePath = path.join(__dirname, 'index.html');
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(500);
        res.end('Error loading index.html');
        return;
      }
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(data);
    });
  } else {
    res.writeHead(404);
    res.end();
  }
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on port ${PORT} at 0.0.0.0`);
});

bot.catch((err, ctx) => {
  console.error(`Ошибка для апдейта ${ctx.update.update_id}:`, err);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

bot.launch().then(() => console.log('Bot launched!'));

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));