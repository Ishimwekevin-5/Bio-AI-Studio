import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Mock data for pathogens and proteins
const MOCK_PATHOGENS: Record<string, any> = {
  "covid-19": {
    name: "SARS-CoV-2 (COVID-19)",
    description: "A novel coronavirus that emerged in 2019, causing a global pandemic.",
    genomeInfo: "Single-stranded positive-sense RNA genome, approximately 30kb in length.",
    proteins: [
      { id: "spike", name: "Spike Protein (S)", role: "Mediates entry into host cells by binding to ACE2 receptors.", pdbId: "6VXX" },
      { id: "envelope", name: "Envelope Protein (E)", role: "Small membrane protein involved in viral assembly and release.", pdbId: "5X29" },
      { id: "membrane", name: "Membrane Protein (M)", role: "Most abundant structural protein, defines the shape of the viral envelope.", pdbId: "7VGR" },
      { id: "nucleocapsid", name: "Nucleocapsid Protein (N)", role: "Packages the RNA genome into a helical ribonucleoprotein complex.", pdbId: "6M3M" }
    ]
  },
  "influenza": {
    name: "Influenza A Virus",
    description: "A highly contagious respiratory virus that causes seasonal flu outbreaks.",
    genomeInfo: "Segmented negative-sense RNA genome, consisting of 8 segments.",
    proteins: [
      { id: "ha", name: "Hemagglutinin (HA)", role: "Binds to sialic acid receptors on host cells to initiate infection.", pdbId: "1RD8" },
      { id: "na", name: "Neuraminidase (NA)", role: "Cleaves sialic acid to allow newly formed viruses to exit the cell.", pdbId: "1NN2" },
      { id: "m1", name: "Matrix Protein (M1)", role: "Forms a shell beneath the viral envelope, providing structural integrity.", pdbId: "1EA7" }
    ]
  }
};

// API Routes
app.get("/api/pathogen", (req, res) => {
  const query = (req.query.q as string || "").toLowerCase();
  const pathogen = MOCK_PATHOGENS[query] || MOCK_PATHOGENS["covid-19"];
  res.json(pathogen);
});

app.post("/api/simulation", (req, res) => {
  const { immuneStrength, exposureLevel } = req.body;
  
  // Generate a simulated immune response timeline
  const days = Array.from({ length: 21 }, (_, i) => i);
  const response = days.map(day => {
    const antibodies = Math.max(0, Math.sin((day - 5) / 5) * immuneStrength * exposureLevel * 10 + (day > 7 ? 5 : 0));
    const tCells = Math.max(0, Math.sin((day - 3) / 4) * immuneStrength * 8 + (day > 5 ? 3 : 0));
    const viralLoad = Math.max(0, exposureLevel * 20 * Math.exp(-((day - 4)**2) / 10));
    
    return {
      day,
      antibodies: Math.round(antibodies * 10) / 10,
      tCells: Math.round(tCells * 10) / 10,
      viralLoad: Math.round(viralLoad * 10) / 10
    };
  });

  res.json(response);
});

async function startServer() {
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
