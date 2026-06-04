# Dead Code Society Rescue (LogiTrack)

## Overview
LogiTrack is a secure Express + MongoDB backend for registering users and creating tracking shipments. It provides APIs to manage shipments, log in users securely, and check system status.

## Tech Stack
| Component | Technology |
|---|---|
| Runtime | Node.js |
| Framework | Express |
| Database | MongoDB & Mongoose |
| Authentication | JSON Web Tokens (JWT) |
| Validation | Joi |
| Hashing | bcrypt |

## Quick Start
1. Clone the repository: `git clone https://github.com/kalviumcommunity/dead-code-society-rescue.git`
2. Install dependencies: `npm install`
3. Set environment configuration: `cp .env.example .env` and fill the variables.
4. Run the app: `npm run dev`

## Environment Variables
| Name | Example | Required | Description |
|---|---|---|---|
| `DATABASE_URL` | `mongodb://localhost:27017/logi` | Yes | MongoDB connection string |
| `JWT_SECRET` | `MySecret123!` | Yes | Secret to sign the JWT |
| `PORT` | `3000` | No | Server port |

## Full API Reference
| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| POST | `/api/register` | No | Register a new user |
| POST | `/api/login` | No | Get JWT token |
| GET | `/api/profile` | Yes | Get the current user profile |
| GET | `/api/shipments` | Yes | View shipments for the current user |
| GET | `/api/shipments/:id` | Yes | View a specific shipment |
| POST | `/api/shipments` | Yes | Create a shipment |
| PATCH | `/api/shipments/:id/status` | Yes | Update shipment status (admis for delivery) |
| DELETE | `/api/shipments/:id` | Yes | Delete a shipment |
| GET | `/api/status` | No | System specs and status |

## Architecture
```
[ Client ] -> [ Routes (/api) ] -> [ Validation Middleware ] -> [ Controllers ] -> [ Services ] -> [ DB Models ]
                                                                        |
                                                                        v
                                                               [ Global Error Handler ]
```
