# Backend (Express + Mongoose + JWT)

## Setup
1. Go to `backend` folder.
2. Copy env file:
   - `backend/.env.example` -> `.env`
3. Install dependencies:
   - `npm install`
4. Run server:
   - `npm run dev`

## Endpoints
### Auth
- `POST /api/auth/signup`
  - body: `{ name, email, password }`
- `POST /api/auth/login`
  - body: `{ email, password }`
  - response: `{ token, user }`

### Users
- `GET /api/users/single?email=...`
- `GET /api/users/single?id=...`

## Notes
- JWT token is expected in header: `Authorization: Bearer <token>`

