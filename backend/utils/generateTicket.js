import PDFDocument from "pdfkit";
import fs from "fs";
import axios from "axios";

async function fetchImageBuffer(url) {
  if (!url || !url.startsWith("http")) return null;
  try {
    const res = await axios.get(url, {
      responseType: 'arraybuffer',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });
    return Buffer.from(res.data);
  } catch (error) {
    console.error("Image Fetch Error:", error.message);
    return null;
  }
}

export const generateTicket = async (booking) => {
  return new Promise(async (resolve, reject) => {
    try {
      const doc = new PDFDocument({ size: [400, 650], margin: 0 });

      const fileName = `ticket_${booking._id}.pdf`;

      if (!fs.existsSync("tickets")) {
        fs.mkdirSync("tickets", { recursive: true });
      }
      const filePath = `tickets/${fileName}`;

      const writeStream = fs.createWriteStream(filePath);
      doc.pipe(writeStream);

      // Dark background like the example M-Ticket edges
      doc.rect(0, 0, 400, 650).fill("#8b0000"); // Reddish star background theme

      // Ticket Card
      doc.roundedRect(30, 100, 340, 420, 15).fill("#ffffff");

      // Movie Image handling
      let imageBuffer = null;
      if (booking.movieImage) {
        imageBuffer = await fetchImageBuffer(booking.movieImage);
      }

      if (imageBuffer) {
        // Draw the image
        try {
          doc.image(imageBuffer, 45, 120, { width: 90, height: 130 });
        } catch (e) { } // ignore image errors
      } else {
        doc.rect(45, 120, 90, 130).fill("#333");
      }

      doc.fillColor("#000000");

      // Title & Format
      doc.font("Helvetica-Bold").fontSize(16).text(booking.movie, 145, 125, { width: 210 });
      doc.fontSize(12).text(`(${booking.language || 'Tamil'}, ${booking.format || '2D'}) (A)`, 145, 150);

      // Details
      doc.font("Helvetica").fontSize(10).fillColor("#555");
      doc.text(`${booking.language || 'Tamil'}, ${booking.format || '2D'}`, 145, 175);
      doc.text(`${booking.date || 'Sun, 08 Dec'} | ${booking.time}`, 145, 195);

      const theaterName = booking.theater || "Vetri Cinemas (Maattuthavani)";
      doc.text(theaterName, 145, 215);

      doc.moveTo(45, 275).lineTo(355, 275).dash(5, { space: 5 }).strokeColor("#ccc").stroke();
      doc.undash();

      // Support text
      doc.rect(45, 290, 310, 25).fill("#f1f1f1");
      doc.fillColor("#555").fontSize(10).text("Tap for support, details & more actions", 45, 298, { align: "center", width: 310 });

      // Ticket Count
      const count = booking.seats ? booking.seats.length : 0;
      doc.fillColor("#000").fontSize(12).text(`${count} Ticket(s)`, 0, 335, { align: "center", width: 400 });

      // Screen
      doc.font("Helvetica-Bold").fontSize(18).text(booking.screen || "SCREEN 1", 0, 360, { align: "center", width: 400 });
      const seatString = booking.seats && booking.seats.length > 0 ? `FIRST CL - ${booking.seats.join(", ")}` : "None Selected";
      doc.font("Helvetica").fontSize(9).fillColor("#888").text(seatString, 0, 385, { align: "center", width: 400 });

      // Booking ID
      doc.font("Helvetica-Bold").fontSize(10).fillColor("#000").text(`BOOKING ID: ${booking._id}`, 0, 415, { align: "center", width: 400 });

      // Cancellation
      doc.rect(30, 450, 340, 25).fill("#f1f1f1");
      doc.fillColor("#555").fontSize(10).text("Cancellation not available for this venue", 30, 458, { align: "center", width: 340 });

      // Total Amount
      doc.fillColor("#000").font("Helvetica-Bold").fontSize(12);
      doc.text("Total Amount", 50, 490);
      const amount = booking.totalPrice || (count * 218);
      doc.text(`Rs. ${amount.toFixed(2)}`, 250, 490, { align: "right", width: 100 });

      doc.end();

      writeStream.on("finish", () => {
        resolve(fileName);
      });
      writeStream.on("error", (err) => {
        reject(err);
      });
    } catch (e) {
      reject(e);
    }
  });
};