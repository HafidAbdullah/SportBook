# SportBook · CSSE4103

SportBook lets players find venues, compare distances, reserve consecutive hours and review completed visits. Administrators manage availability, facilities, users, bookings and reviews. The API uses Oman time (UTC+4). The price shown is the booking value in OMR. There is no payment processor.

## Run locally with Docker

Use a clean checkout and Docker Compose v2. Copy .env.example to .env in this folder. Choose a private DEMO_PASSWORD with at least 12 characters, an uppercase letter and a digit. Do not publish that file.

    docker compose up --build

Open http://localhost:3003 and check http://localhost:3003/api/health. Sign in as player@sportbook.test or admin@sportbook.test with your chosen password. The private Docker network creates an independent database, sportbook_demo. The seed runs once per fresh data volume. Existing passwords do not change on restart. Stop with docker compose down. The volume remains in place.

## Run without Docker

Use Node 24 or 26 and npm. From the project root:

    npm ci --prefix server
    npm ci --prefix client
    npm run build --prefix client

For local MongoDB copy server/.env.example to server/.env and choose DEMO_PASSWORD. For an existing Atlas demo set MONGODB_URI to the full URI including /sportbook_demo, set DEMO_SEED=false and do not commit the file. Use a database-specific account. Run from the server folder so dotenv can read server/.env:

    cd server
    npm start

The built site and API share port 3003. For frontend development use npm run dev --prefix client from another root terminal. Default dev API is http://localhost:3003/api. Override VITE_API_URL at build time only when using a separate origin and set CLIENT_ORIGIN on the server. Use HTTPS or localhost for location permission.

## Test and rehearse

    npm test --prefix client
    node --test server/tests/*.test.js
    npm run build --prefix client

Seven React tests check login rejection, search, sport filters, empty results, location ranking, denied permission and booking conflicts with pricing. Four Node tests check registration, booking input, facility fields and role/ownership enforcement. See docs/VIVA.md. The workflow .github/workflows/checks.yml runs the test suites, the web build and the Docker build on GitHub. A local build is not evidence of a successful hosted CI run.

## Data and architecture

React Router selects screens. Redux Toolkit owns the session, facility and booking state. Axios sends a session token to the configured API. Express mounts handlers under /api. Mongoose persists Users, Facilities, Bookings, reviews and timeblocks. Four non-user collections have numerical, text, Boolean and BSON date fields. The booking date is a local calendar string, while createdAt and updatedAt are BSON dates. isDemo identifies fixture records. Demo venue labels and coordinates are illustrative. Enter verified venue coordinates in the facility editor before real use. Browser coordinates stay on the device.

## Release checklist

- Edit client/src/components/team.json to confirm contributions, actual AI usage, GitHub URL and live URL. Complete the report fields individually. Use genuine commits and pull requests for future work. Do not reconstruct past contributions.
- Prototype [SportBook on Figma](https://www.figma.com/design/7Xbf9KCT075e1GptOsE8Xf/Untitled). Check the final login flow and the About screen against the prototype.
- For public hosting use the root Dockerfile, PORT supplied by the host, /api/health and a restricted Atlas account in MONGODB_URI. Set DEMO_SEED=false for an existing database. No real data should be used for a public demo. Keep a single server instance because sessions and the booking queue live in memory.
- Before public access, restrict password recovery at the gateway or introduce verified ownership with team approval. The preserved reset handler alone does not prove ownership. Rotate the Atlas credentials previously embedded in older archives before sharing them. Do not commit any .env, private launcher, credentials or older archives.
- Only a supervised build, running public URL, genuine repository history, individual viva and course portal submissions satisfy the corresponding course checks.
