# FunPay Night Lite

Тёмная тема для [FunPay](https://funpay.com/). Почти чёрный фон, светлый текст и голубые ссылки. Цвета аватаров и товаров остаются прежними.

**[Скачать для Яндекс Браузера (.crx)](https://github.com/c1596/funpay-night-lite/releases/latest/download/FunPayNightLite.crx)** · **[Скачать для Chrome (.zip)](https://github.com/c1596/funpay-night-lite/releases/latest/download/FunPayNightLite.zip)**

## Яндекс Браузер

1. Скачайте файл **FunPayNightLite.crx** по ссылке выше.
2. Вставьте `browser://tune/` в адресную строку и нажмите Enter.
3. Перетащите файл из папки загрузок на страницу дополнений. Подтвердите установку и обновите FunPay.

Если браузер не принимает CRX, используйте ZIP по инструкции ниже. В Яндекс Браузере откройте `browser://extensions/`.

## Google Chrome

1. Распакуйте **FunPayNightLite.zip** в отдельную папку, которую не будете перемещать.
2. Откройте `chrome://extensions/` и включите **Режим разработчика**.
3. Нажмите **Загрузить распакованное расширение** и выберите папку с `manifest.json`. Обновите FunPay.

Чтобы вернуть светлую тему, отключите расширение и обновите страницу. Обновления выходят в [Releases](https://github.com/c1596/funpay-night-lite/releases). Если у вас уже стоит Lite 1.2.0, переустанавливать её не нужно.

## Как выглядит каталог

![Каталог игр FunPay с включённой тёмной темой](docs/catalog.png)

## Что внутри

Браузер применяет [night.css](extension/night.css) только на `https://funpay.com/*`. В расширении нет JavaScript, аналитики и внешних запросов. Оно не собирает данные. Область действия указана в [манифесте](extension/manifest.json).

Независимый проект, не связанный с администрацией FunPay.
