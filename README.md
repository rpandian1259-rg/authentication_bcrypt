# Authentication API

இந்த project Node.js, Express, MongoDB use பண்ணி user register மற்றும் login செய்யும் simple API.

## Requirements

- Node.js and npm install செய்திருக்க வேண்டும்.
- MongoDB local-ஆக run ஆக வேண்டும், அல்லது MongoDB connection URI இருக்க வேண்டும்.

## Setup

1. Project folder-ல் terminal open செய்து dependencies install செய்யுங்கள்:

   ```bash
   npm install
   ```

2. Project root-ல் `.env` file create செய்து கீழே உள்ள values add செய்யுங்கள். உங்கள் real MongoDB URI மற்றும் ஒரு நீளமான secret value use பண்ணுங்கள்.

   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/authentication_bcrypt
   PORT=5000
   JWT_SECRET=replace_with_a_long_random_secret
   JWT_EXPIRES_IN=1d
   JWT_REFRESH_SECRET=replace_with_another_long_random_secret
   JWT_REFRESH_EXPIRES_IN=2d
   ```

   `.env` file-ஐ Git-ல் commit செய்ய வேண்டாம்; அது `.gitignore`-ல் உள்ளது.

3. Server start செய்யுங்கள்:

   ```bash
   npm run dev
   ```

   அல்லது normal start:

   ```bash
   npm start
   ```

MongoDB connection successful ஆன பிறகு server `http://localhost:5000`-ல் run ஆகும். வேறு port வேண்டுமென்றால் `.env`-ல் `PORT` value மாற்றுங்கள்.

## Postman-ல் test செய்வது

முதலில் `POST http://localhost:5000/api/auth/register` request அனுப்பி ஒரு user create செய்யுங்கள். **Body → raw → JSON** select செய்து:

```json
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "TestPass123"
}
```

அடுத்து `POST http://localhost:5000/api/auth/login` request அனுப்புங்கள். அதே email மற்றும் password-ஐ body-ல் கொடுக்கவும்:

```json
{
  "email": "test@example.com",
  "password": "TestPass123"
}
```

Login success ஆனால் response-ல் JWT token மற்றும் user details வரும். Password database-ல் bcrypt hash-ஆக save செய்யப்படும்.

## API routes

| Method | Endpoint | வேலை |
|---|---|---|
| `POST` | `/api/auth/register` | புதிய user create செய்யும் |
| `POST` | `/api/auth/login` | Email/password verify செய்து JWT தரும் |
| `POST` | `/api/auth/refresh` | Cookie-ல் உள்ள refresh token மூலம் access token புதுப்பிக்கும் |

Email ஏற்கனவே இருந்தால் registration `409` return செய்யும். Login details தவறாக இருந்தால் `401` return செய்யும்.

## Common issues

- **MongoDB connection error:** MongoDB run ஆகிறதா, `.env`-ல் `MONGO_URI` சரியா என்று check செய்யுங்கள்.
- **Postman `404 Not Found`:** URL path `/api/auth/login` அல்லது `/api/auth/register` என்று சரிபாருங்கள். `/auth/loginUser` இந்த project-ல் route இல்லை.
- **Login `401`:** முதலில் register செய்த அதே email/password-ஐ பயன்படுத்துங்கள்.
- **Login `500`:** `.env`-ல் `JWT_SECRET` மற்றும் `JWT_EXPIRES_IN` values இருக்கிறதா பாருங்கள்.
