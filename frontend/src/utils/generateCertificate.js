import jsPDF from "jspdf";

const generateCertificate = ({
  studentName,
  courseName,
  certificateId,
  completionDate,
}) => {
  const doc = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: "a4",
  });

  const formattedDate = new Date(completionDate).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  // Background
  doc.setFillColor(248, 250, 252);
  doc.rect(0, 0, 297, 210, "F");

  // Outer border
  doc.setDrawColor(30, 64, 120);
  doc.setLineWidth(2);
  doc.rect(8, 8, 281, 194);

  // Inner border
  doc.setDrawColor(190, 155, 75);
  doc.setLineWidth(0.8);
  doc.rect(13, 13, 271, 184);

  // LMS branding
  doc.setTextColor(30, 64, 120);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text("E-LEARNING MANAGEMENT SYSTEM", 148.5, 38, {
    align: "center",
  });

  // Certificate heading
  doc.setTextColor(180, 135, 45);
  doc.setFontSize(32);
  doc.text("CERTIFICATE", 148.5, 65, {
    align: "center",
  });

  doc.setFontSize(18);
  doc.text("OF COMPLETION", 148.5, 76, {
    align: "center",
  });

  // Main content
  doc.setTextColor(70, 70, 70);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(14);
  doc.text("This certificate is proudly presented to", 148.5, 96, {
    align: "center",
  });

  doc.setTextColor(30, 64, 120);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(27);
  doc.text(studentName || "Student", 148.5, 113, {
    align: "center",
  });

  doc.setDrawColor(190, 155, 75);
  doc.line(65, 118, 232, 118);

  doc.setTextColor(70, 70, 70);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(14);
  doc.text("For successfully completing the course", 148.5, 132, {
    align: "center",
  });

  doc.setTextColor(30, 64, 120);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(21);

  const courseLines = doc.splitTextToSize(courseName || "Online Course", 220);
  doc.text(courseLines, 148.5, 145, {
    align: "center",
  });

  // Completion date
  doc.setTextColor(70, 70, 70);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  doc.text(`Completion Date: ${formattedDate}`, 148.5, 171, {
    align: "center",
  });

  doc.setFontSize(10);
  doc.text(`Certificate ID: ${certificateId}`, 148.5, 184, {
    align: "center",
  });

  // Download PDF
  doc.save(`Certificate-${certificateId}.pdf`);
};

export default generateCertificate;
