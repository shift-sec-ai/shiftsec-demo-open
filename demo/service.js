import { createApp, h, onMounted, ref } from './vendor/vue-3.5.46/vue.runtime.esm-browser.prod.js';

createApp({
  setup() {
    const message = ref('Загружаем имя сервиса…');

    onMounted(async () => {
      try {
        const response = await fetch('/sample.php');
        if (!response.ok) throw new Error('Service request failed');

        const { service } = await response.json();
        if (typeof service !== 'string' || !service.trim()) {
          throw new Error('Missing service name');
        }
        message.value = service;
      } catch {
        message.value = 'Не удалось загрузить имя сервиса.';
      }
    });

    return () => h('span', message.value);
  },
}).mount('#service');
