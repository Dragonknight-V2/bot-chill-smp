const mineflayer = require('mineflayer');
const express = require('express');
const app = express();

const CONFIG = {
  host: '15.235.144.117',
  port: 11607,
  username: 'treo_24_7',
  version: '1.20.4'
};

app.get('/', (req, res) => res.send('Bot Chill SMP dang hoat dong 24/7!'));
app.listen(process.env.PORT || 3000);

function createBot() {
  const bot = mineflayer.createBot(CONFIG);
  let moveTimer = null;
  let jumpTimer = null;

  bot.on('spawn', () => {
    console.log('Bot da vao server thanh cong!');

    // Tự động đăng nhập AuthMe và bật tàng hình
    setTimeout(() => {
      bot.chat('/register matkhau123 matkhau123'); // Đổi thành mật khẩu của bot
      bot.chat('/login matkhau123');
      setTimeout(() => {
        bot.chat('/vanish');
      }, 1500);
    }, 2000);

    if (moveTimer) clearInterval(moveTimer);
    if (jumpTimer) clearInterval(jumpTimer);

    // Giữ phím đi tới (forward) liên tục không ngừng
    bot.setControlState('forward', true);
    bot.setControlState('sprint', true);

    // Đổi hướng nhìn ngẫu nhiên mỗi 2.5 giây trong khi vẫn đang đi liên tục
    moveTimer = setInterval(() => {
      bot.setControlState('forward', true);
      bot.setControlState('sprint', Math.random() > 0.4); // Lúc chạy nhanh, lúc đi bộ

      const yaw = Math.random() * Math.PI * 2;
      const pitch = (Math.random() - 0.5) * 0.5;
      bot.look(yaw, pitch, false);

      // Thi thoảng vung tay cho tự nhiên
      if (Math.random() > 0.6) bot.swingArm('right');
    }, 2500);

    // Tự động nhảy liên tục mỗi 1 giây để vượt bậc thang / chướng ngại vật không bị kẹt tường
    jumpTimer = setInterval(() => {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 300);
    }, 1000);
  });

  bot.on('end', () => {
    console.log('Mat ket noi, dang tu dong vao lai sau 15 giay...');
    if (moveTimer) clearInterval(moveTimer);
    if (jumpTimer) clearInterval(jumpTimer);
    setTimeout(createBot, 15000);
  });

  bot.on('kicked', (reason) => {
    console.log('Bot bi kick:', reason);
  });

  bot.on('error', (err) => {
    console.log('Loi ket noi:', err.message);
  });
}

createBot();
