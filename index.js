const mineflayer = require('mineflayer');
const autoAuth = require('mineflayer-auto-auth');

// الإعدادات من متغيرات البيئة
const config = {
  host: process.env.MC_HOST,
  port: parseInt(process.env.MC_PORT),
  username: process.env.BOT_USERNAME,
  password: process.env.BOT_PASSWORD || '',
  version: process.env.MC_VERSION || '1.20.1'
};

function createBot() {
  const bot = mineflayer.createBot({
    host: config.host,
    port: config.port,
    username: config.username,
    version: config.version,
    plugins: [autoAuth],
    AutoAuth: {
      logging: true,
      password: config.password
    }
  });

  bot.on('login', () => {
    console.log(`✅ ${config.username} دخل السيرفر`);
    // حركات عشوائية حتى لا يُطرد بسبب AFK
    setInterval(() => {
      const actions = ['forward', 'back', 'left', 'right'];
      const rand = actions[Math.floor(Math.random() * actions.length)];
      bot.setControlState(rand, true);
      setTimeout(() => bot.setControlState(rand, false), 500);
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 200);
      // أحياناً يضرب أو يدور لزيادة المحاكاة
      if (Math.random() < 0.3) bot.swingArm();
    }, 3000 + Math.random() * 2000);
  });

  bot.on('end', () => {
    console.log('🔁 انقطع الاتصال. إعادة المحاولة بعد 10 ثوانٍ...');
    setTimeout(createBot, 10000);
  });

  bot.on('error', (err) => console.log('خطأ:', err.message));
}

createBot();