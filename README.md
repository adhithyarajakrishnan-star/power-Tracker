# PowerTrack – Electricity Usage Monitoring and Monthly Bill Estimation

A beginner-friendly full-stack project using React (Vite) for the frontend and Node.js + Express for the backend.

## Project structure

```text
PowerTrack/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── BillForm.jsx
│   │   │   ├── ResultCard.jsx
│   │   │   └── HistoryList.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── style.css
│   ├── index.html
│   └── package.json
├── server/
│   ├── Controller/
│   │   └── billController.js
│   ├── model/
│   │   └── bill.js
│   ├── Routes/
│   │   └── billRoutes.js
│   ├── package.json
│   └── Server.js
└── README.md
```

## Requirements

Install Node.js (LTS) and Visual Studio Code.

## Run the backend

Open a VS Code terminal in the `PowerTrack` folder:

```bash
cd server
npm install
npm run dev
```

The backend runs at `http://localhost:5000`.

## Run the frontend

Open a **second terminal** in VS Code:

```bash
cd client
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## How to use

1. Enter a consumer name.
2. Enter the month.
3. Enter electricity units consumed.
4. Enter your rate per unit and fixed charge.
5. Select **Calculate bill**.

The app sends the details to the Express backend and displays the estimated amount. Recent calculations are kept in the browser while the page remains open.

## Bill calculation used in this beginner version

`Estimated bill = (Units consumed × Rate per unit) + Fixed charge`

This is a simple configurable estimate for learning and demonstration. It is **not an official TANGEDCO tariff calculator**. Actual electricity bills may include slabs, taxes, subsidies, and other charges.

## Important

- Keep both terminals running while using the app.
- The frontend uses `http://localhost:5000/api/bills/calculate`.
- No database is required for this first working version. This keeps setup simple; data is not permanently saved.
