import express from "express";
import cors from "cors";
 
const app = express();
app.use(cors());
app.use(express.json());
 
// stockage temporaire en mémoire
const sessions = {};
 
// recevoir les réponses
app.post("/submit", (req, res) => {
  const { code, partner, answers } = req.body;
 
  if (!sessions[code]) {
    sessions[code] = {};
  }
 
  sessions[code][partner] = answers;
 
  const ready = sessions[code].p1 && sessions[code].p2;
 
  res.json({ status: ready ? "ready" : "waiting" });
});
 
// récupérer les résultats
app.get("/results/:code", (req, res) => {
  const session = sessions[req.params.code];
 
  if (!session || !session.p1 || !session.p2) {
    return res.json({ status: "waiting" });
  }
 
  res.json({
    status: "ready",
    p1: session.p1,
    p2: session.p2
  });
});
 
app.listen(3000, () => {
  console.log(" Serveur synchro prêt sur http://localhost:3000");
});
