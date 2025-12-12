import express from "express";
import sendCertificateMalier from "./mailer.js";
import generateCertificate from "./certificateGenerator.js";
const app = express();
const port = 3000;
app.use(express.json());

app.post("/generateCertificate", async (req, res) => {
  try {
    const { name, email, gst, businessName, address } = req.body;

    const { pdfPath, jpgPath } = await generateCertificate({
      name,
      email,
      gst,
      businessName,
      address,
    });

    await sendCertificateMalier(email, pdfPath, jpgPath);

    res.json({
      message: "Certificate generated and emailed successfully!",
      pdfPath,
      jpgPath,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to generate certificate" });
  }
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
