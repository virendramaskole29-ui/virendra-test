import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { google } from "googleapis";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Google Sheets Auth
  const auth = new google.auth.JWT({
    email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    scopes: ['https://www.googleapis.com/auth/spreadsheets']
  });

  const sheets = google.sheets({ version: 'v4', auth });

  // API Route to save order
  app.post("/api/orders", async (req, res) => {
    try {
      const { customer, items, total, paymentMethod } = req.body;
      
      if (!process.env.GOOGLE_SHEET_ID) {
        console.warn("GOOGLE_SHEET_ID not set. Skipping Google Sheets logging.");
        return res.json({ success: true, message: "Order processed (Sheets logging skipped)" });
      }

      const date = new Date().toLocaleString();
      const itemNames = items.map((item: any) => `${item.name} (x${item.quantity})`).join(", ");

      const values = [
        [
          date,
          `${customer.firstName} ${customer.lastName}`,
          customer.address,
          customer.city,
          customer.postalCode,
          itemNames,
          total,
          paymentMethod,
          "Pending"
        ]
      ];

      await sheets.spreadsheets.values.append({
        spreadsheetId: process.env.GOOGLE_SHEET_ID,
        range: 'Sheet1!A:I',
        valueInputOption: 'USER_ENTERED',
        requestBody: { values },
      });

      res.json({ success: true });
    } catch (error) {
      console.error("Error saving to Google Sheets:", error);
      res.status(500).json({ success: false, error: "Failed to log order" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
