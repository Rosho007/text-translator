const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

app.get("/translate", async (req, res) => {
  const { text, from, to } = req.query;
  try {
    const response = await fetch(
      `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${from}&tl=${to}&dt=t&q=${encodeURIComponent(text)}`
    );
    const data = await response.json();
    res.json({ translated: data[0][0][0] });
  } catch (e) {
    res.json({ translated: "Error!" });
  }
});

app.listen(5000, () => {
  console.log("Backend chaloo ahe! 🔥");
});