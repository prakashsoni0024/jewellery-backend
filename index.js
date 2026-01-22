import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());

app.get("/api/live-prices", async (req, res) => {
  try {
    const headers = {
      "x-access-token": process.env.GOLD_API_KEY,
      "Content-Type": "application/json",
    };

    const goldRes = await fetch("https://www.goldapi.io/api/XAU/INR", { headers });
    const goldData = await goldRes.json();

    const silverRes = await fetch("https://www.goldapi.io/api/XAG/INR", { headers });
    const silverData = await silverRes.json();


    res.json({
      gold: {
        "24k": goldData.price_gram_24k,
        "22k": goldData.price_gram_22k,
      },
      silver: {
        price: silverData.price_gram_24k,
      },
      updatedAt: goldData.timestamp,
    });

  } catch (error) {
    console.error("Backend error:", error);
    res.status(500).json({ error: "Failed to fetch live prices" });
  }
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});

