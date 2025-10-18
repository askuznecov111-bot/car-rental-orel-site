// Скрипт для обработки формы бронирования
document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('booking-form');
  const message = document.getElementById('booking-message');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      const carType = document.getElementById('car-type').value;
      const pickup = document.getElementById('pickup').value;
      const dropoff = document.getElementById('dropoff').value;
      const name = document.getElementById('name').value;
      const phone = document.getElementById('phone').value;
      // Формируем сообщение для пользователя
      const text = `Спасибо, ${name}! Мы получили вашу заявку на категорию «${carType}» с ${pickup} по ${dropoff}. Наш менеджер свяжется с вами по телефону ${phone} для подтверждения.`;
      // Выводим сообщение
      message.innerHTML = `<p class="text-green-600 font-semibold">${text}</p>`;
      // Сбрасываем форму
      form.reset();
      // Прокручиваем к сообщению
      message.scrollIntoView({ behavior: 'smooth' });
    });
  }
});