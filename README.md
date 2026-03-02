# Daylight ES365 Platform

A comprehensive platform for crypto mining operations, game streaming, equipment rental, and marketplace functionality.

## Features

- **Authentication System**: Secure email/password authentication with Supabase
- **Live Streaming**: Real-time streaming for miners and gamers with WebRTC
- **Marketplace**: Buy/sell mining equipment with chat and offer system
- **Equipment Rental**: Rent mining equipment with automated payment scheduling
- **Card Purchase System**: Purchase prepaid cards for platform services
- **DL365 Wallet**: Integrated cryptocurrency wallet for transactions
- **Compute Management**: Monitor and manage computational resources
- **Admin Dashboard**: Complete admin control with backup and notification systems

## Tech Stack

- **Frontend**: React + TypeScript + Vite
- **Backend**: Supabase (PostgreSQL + Edge Functions)
- **Real-time**: WebRTC for streaming
- **Authentication**: Supabase Auth
- **Database**: PostgreSQL with Row Level Security

## Deployment

Built for deployment at: www.dles365.com

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables in `.env`:
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. Run development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## Database Migrations

All database migrations are in `supabase/migrations/` and include:
- User profiles and wallet system
- Streaming functionality
- Marketplace and chat
- Equipment rental system
- Card purchase system
- Admin and notification system

## Edge Functions

- `send-notification`: Push notification service

## License

All rights reserved - Daylight ES365 Platform
