# Чистовая — Клининг после ремонта (Казань)

Проект запуска клининговой компании **«Чистовая»** (специализация: уборка после ремонта в Казани, B2C и B2B, личный выезд руководителя на оценку и приёмку).

## Живые версии сайта и веб-приложения (GitHub Pages)
- **Вариант 1 (основной — Сапфир и лёд, Tenor Sans, тёмный + камень):** https://olesia-boop.github.io/chistovaya-site/
- **Вариант 2 (тёмный Bento, Unbounded):** https://olesia-boop.github.io/chistovaya-site/v2.html
- **Вариант 3 (светлое «Морозное стекло», Сапфир и лёд, Tenor Sans):** https://olesia-boop.github.io/chistovaya-site/v3.html
- **Внутреннее веб-приложение для бригад (PWA, прототип):** https://olesia-boop.github.io/chistovaya-site/app/
- **Дорожная карта и чек-лист запуска компании:** https://olesia-boop.github.io/chistovaya-site/launch/

## Документация и материалы из чата
- [01 — Пошаговый план запуска в Казани](docs/01-launch-plan.md)
- [02 — Стратегия по сайту, приложению и неймингу](docs/02-site-and-app-strategy.md)
- [03 — Сравнительный анализ цен 35 конкурентов в Казани](docs/03-kazan-competitors-prices.md)
- [04 — Инструкция по профхимии для клинеров (Можно / Нельзя)](docs/04-chemistry-guide.md)
- [Таблица цен конкурентов для Excel (CSV)](docs/kazan_competitors_prices.csv)

## Быстрая настройка сайта (`config.js`)
Все контакты, тарифы калькулятора и подключение Telegram-бота находятся в одном файле `config.js`:
1. Замените телефон, Telegram, почту и реквизиты ИП в блоке `brand`.
2. При необходимости скорректируйте тарифы в блоке `pricing`.
3. Для получения заявок с сайта прямо в Telegram создайте бота через `@BotFather`, узнайте свой `chat_id` через `@userinfobot` и впишите их в блок `telegram`.
