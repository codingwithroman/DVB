# De Vervoerboer — Full-Stack CRM

Full-stack CRM-applicatie gebouwd voor **De Vervoerboer** om klantrelaties, verhuisopdrachten, planning en administratie te centraliseren.

## Functionaliteiten
- **Dashboard & KPI-visualisatie**: Overzicht van aankomende opdrachten, recente relaties en maandelijkse statistieken (`Chart.js`).
- **Klant- en Opdrachtbeheer**: Volledig CRUD-beheer voor relaties en verhuizingen (`MongoDB` / `Mongoose`).
- **Google Calendar OAuth2-integratie**: Automatisch aanmaken en bijwerken van plannings- en bezoekafspraken via `googleapis`.
- **e-Boekhouden SOAP API-koppeling**: Directe synchronisatie van relaties en boekhoudgegevens via `strong-soap`.
- **Authenticatie**: Beveiligde login en API-routes met `JWT` en `bcrypt`.

## Tech Stack
- **Frontend**: React 18, React Router, Axios, Chart.js (`react-chartjs-2`)
- **Backend**: Node.js, Express, MongoDB (`Mongoose`), `jsonwebtoken`, `bcrypt`, `googleapis`, `strong-soap`

## Lokale Setup
1. **Backend**:
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Vul .env en Google OAuth credentials.json aan
   node server.js
   ```
2. **Frontend**:
   ```bash
   cd frontend
   npm install
   npm start
   ```
