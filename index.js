const mineflayer = require('mineflayer');
const express = require('express');
const app = express();

const CONFIG = {
  host: 'chill-smp.mcsh.gg', // Thay bằng IP Java của server MCServerHost mới
  port: 10014,               // Thay bằng Cổng Java của server mới (nếu khác 25565)
  username: 'BotChill',
  version: '1.20.4'          // Giữ nguyên 1.20.4 (server có ViaVersion nên vào mượt)
};

app.get('/', (req, res) => res.send('Bot Chill SMP dang hoat dong 24/7!'));
app.listen(process.env.PORT || 3000);

function createBot() {
  const bot = mineflayer.createBot(CONFIG);
  let actionTimer = null;

  bot.on('spawn', () => {
    console.log('Bot da vao server thanh cong!');

    // Tự động đăng nhập AuthMe và bật tàng hình sau khi vào server
    setTimeout(() => {
      bot.chat('/register matkhau123 matkhau123'); // Đổi mật khẩu của BotChill
      bot.chat('/login matkhau123');
      setTimeout(() => {
        bot.chat('/vanish');
      }, 1500);
    }, 2000);

    // Dọn dẹp bộ đếm cũ nếu có
    if (actionTimer) clearInterval(actionTimer);

    // Thực hiện chuỗi hành động ngẫu nhiên giống người chơi thật mỗi 18 giây
    actionTimer = setInterval(() => {
      const yaw = (Math.random() - 0.5) * Math.PI * 2;
      const pitch = (Math.random() - 0.5) * 0.8;
      bot.look(yaw, pitch, false);

      bot.swingArm('right');

      const moveChoice = Math.floor(Math.random() * 3);
      if (moveChoice === 0) {
        bot.setControlState('forward', true);
        setTimeout(() => {
          bot.setControlState('forward', false);
          bot.setControlState('back', true);
          setTimeout(() => bot.setControlState('back', false), 350);
        }, 350);
      } else if (moveChoice === 1) {
        bot.setControlState('jump', true);
        setTimeout(() => bot.setControlState('jump', false), 400);
      } else {
        bot.setControlState('sneak', true);
        setTimeout(() => bot.setControlState('sneak', false), 800);
      }
    }, 18000);
  });

  bot.on('end', () => {
    console.log('Mat ket noi, dang tu dong vao lai sau 15 giay...');
    if (actionTimer) clearInterval(actionTimer);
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
