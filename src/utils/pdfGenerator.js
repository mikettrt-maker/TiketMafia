import jsPDF from "jspdf";

function generateQrData(id) {
  const size = 11;
  const cells = [];
  const data = id.replace(/-/g, "").split("").map((c) => c.charCodeAt(0));
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      const idx = row * size + col;
      const val = data[idx % data.length] || row + col;
      cells.push(val % 2 === 0);
    }
  }
  return cells;
}

export function generateTicketPdf(ticket) {
  const doc = new jsPDF("landscape", "mm", [200, 80]);
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();

  doc.setFillColor(5, 0, 15);
  doc.rect(0, 0, pageW, pageH, "F");

  const purple = [192, 132, 252];
  const lightPurple = [167, 139, 250];
  const mutedPurple = [107, 85, 180];

  doc.setFillColor(...purple);
  doc.rect(0, 0, 7, pageH, "F");

  doc.setFontSize(16);
  doc.setTextColor(...purple);
  doc.text(ticket.eventName, 14, 16);

  doc.setFontSize(8);
  doc.setTextColor(...mutedPurple);
  doc.text([`${ticket.date} | ${ticket.time}`, `Grado: ${ticket.grade}`], 14, 27);

  doc.setFontSize(10);
  doc.setTextColor(200, 200, 210);
  doc.text(`Comprador: ${ticket.buyer}`, 14, 42);

  doc.setFontSize(9);
  doc.setTextColor(...lightPurple);
  doc.text(`${ticket.quantity} x ${ticket.typeName}`, 14, 54);

  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...purple);
  doc.text(`$${ticket.total}`, 14, 72);

  doc.setDrawColor(...purple);
  doc.setLineWidth(0.3);
  doc.line(96, 8, 96, pageH - 8);

  doc.setFontSize(12);
  doc.setTextColor(...purple);
  doc.setFont("helvetica", "bold");
  doc.text("TiketMafia", 108, 16);

  doc.setFontSize(7);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(...mutedPurple);
  doc.text("Boleto digital", 108, 23);

  doc.setFontSize(6);
  doc.setTextColor(...mutedPurple);
  doc.text(`ID: ${ticket.id}`, 108, 32);

  const qrCells = generateQrData(ticket.id);
  const qrSize = 26;
  const qrX = 108;
  const qrY = 40;
  const cellSize = qrSize / 11;

  doc.setFillColor(255, 255, 255);
  doc.roundedRect(qrX - 2, qrY - 2, qrSize + 4, qrSize + 4, 2, 2, "F");

  doc.setFillColor(...purple);
  for (let row = 0; row < 11; row++) {
    for (let col = 0; col < 11; col++) {
      const idx = row * 11 + col;
      if (qrCells[idx]) {
        doc.rect(qrX + col * cellSize, qrY + row * cellSize, cellSize, cellSize, "F");
      }
    }
  }

  const blob = doc.output("blob");
  const url = URL.createObjectURL(blob);
  window.open(url, "_blank");
}
