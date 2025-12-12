import fs from "fs-extra";       
import handlebars from "handlebars";
import puppeteer from "puppeteer";
import path from "path";
import { fileURLToPath } from "url";

// Fix __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const generateCertificate = async (data) => {
  const templatePath = path.join(__dirname, "./certificate.hbs");
  const templateHtml = fs.readFileSync(templatePath, "utf8");

  const template = handlebars.compile(templateHtml);
  const html = template(data);

  const outPutPath = path.join(__dirname, "./outPut");
  await fs.ensureDir(outPutPath);

  const pdfPath = `${outPutPath}/${data.name}-certificate.pdf`;
  const jpgPath = `${outPutPath}/${data.name}-certificate.jpg`;

  const browser = await puppeteer.launch({ headless: "new" });
  const page = await browser.newPage();

  await page.setContent(html, { waitUntil: "networkidle0" });

  // Generate PDF
  await page.pdf({
    path: pdfPath,
    format: "A4",
    printBackground: true,
  });

  // Generate JPG
  await page.screenshot({
    path: jpgPath,
    type: "jpeg",
    quality: 90,
    fullPage: true,
  });

  await browser.close();

  return { pdfPath, jpgPath };
};

export default generateCertificate;
