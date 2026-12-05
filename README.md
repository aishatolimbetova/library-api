# Library REST API

REST API «Библиотека» (авторы, книги, читатели, выдачи) на Spring Boot 3, Java 17, PostgreSQL.
Есть Swagger UI и простой веб-интерфейс.

## Что нужно для запуска
- Java 17 или выше
- Maven (или встроенная обёртка `mvnw`)
- PostgreSQL

## Запуск
1. Создайте базу данных:
   ```sql
   CREATE DATABASE library;
   ```
2. Задайте переменные окружения:
    - Windows PowerShell:
      ```powershell
      $env:DB_URL="jdbc:postgresql://localhost:5432/library"
      $env:DB_USERNAME="postgres"
      $env:DB_PASSWORD="ваш_пароль"
      ```
    - Linux/macOS:
      ```bash
      export DB_URL=jdbc:postgresql://localhost:5432/library
      export DB_USERNAME=postgres
      export DB_PASSWORD=ваш_пароль
      ```
3. Запустите приложение:
   ```
   mvn spring-boot:run
   ```
4. Откройте в браузере:
    - Веб-интерфейс: http://localhost:8080/
    - Swagger UI: http://localhost:8080/swagger-ui.html

## Переменные окружения
| Переменная | Описание |
|---|---|
| `DB_URL` | JDBC-адрес базы, например `jdbc:postgresql://localhost:5432/library` |
| `DB_USERNAME` | Пользователь PostgreSQL |
| `DB_PASSWORD` | Пароль пользователя |

## Тесты
```
mvn clean