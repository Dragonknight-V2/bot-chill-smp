const mineflayer = require('mineflayer');
const express = require('express');
const app = express();

const CONFIG = {
  host: 'chill-smp.mcsh.gg',
  username: 'treo_24_7',
  version: '1.20.4'
};

app.get('/', (req, res) => res.send('Bot Chill SMP dang hoat dong 24/7!'));
app.listen(process.env.PORT || 3000);

function createBot() {
  const bot = mineflayer.createBot(CONFIG);
  let actionTimer = null;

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

    if (actionTimer) clearInterval(actionTimer);

    // Chu kỳ đi lại ngẫu nhiên xung quanh mỗi 5-8 giây
    actionTimer = setInterval(() => {
      // 1. Tắt hết phím di chuyển cũ trước khi đổi hướng mới
      bot.clearControlStates();

      // 2. Xoay hướng nhìn ngẫu nhiên 360 độ
      const yaw = Math.random() * Math.PI * 2;
      const pitch = (Math.random() - 0.5) * 0.6;
      bot.look(yaw, pitch, false);

      // 3. Chọn ngẫu nhiên một kiểu di chuyển xung quanh
      const action = Math.floor(Math.random() * 5);

      if (action === 0 || action === 1) {
        // Đi tới theo hướng vừa xoay trong 1.5 - 2.5 giây
        bot.setControlState('forward', true);
        if (Math.random() > 0.5) bot.setControlState('sprint', true); // Thi thoảng chạy nhanh
        const walkTime = 1500 + Math.floor(Math.random() * 1000);
        setTimeout(() => {
          bot.setControlState('forward', false);
          bot.setControlState('sprint', false);
        }, walkTime);
      } else if (action === 2) {
        // Đi chéo sang trái hoặc phải kết hợp nhảy
        const side = Math.random() > 0.5 ? 'left' : 'right';
        bot.setControlState(side, true);
        bot.setControlState('jump', true);
        setTimeout(() => {
          bot.setControlState(side, false);
          bot.setControlState('jump', false);
        }, 1200);
      } else if (action === 3) {
        // Đứng lại vung tay và nhảy nhẹ
        bot.swingArm('right');
        bot.setControlState('jump', true);
        setTimeout(() => bot.setControlState('jump', false), 400);
      } else {
        // Ngồi xuống (Sneak) nhìn xung quanh như người thật
        bot.setControlState('sneak', true);
        setTimeout(() => bot.setControlState('sneak', false), 1500);
      }
    }, 6000); // Thực hiện hành động mới mỗi 6 giây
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
