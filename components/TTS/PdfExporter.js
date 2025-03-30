"use client";

import { useCallback } from "react";
import { jsPDF } from "jspdf";
import { toast } from "sonner";
import "jspdf-autotable";

export default function PdfExporter({
  soapNote,
  translatedSoap,
  inTranslatedMode = false,
}) {
  const exportToPdf = useCallback(async () => {
    try {
      toast.info("Preparing PDF export...");

      // Get the note content to display in PDF
      const noteContent = inTranslatedMode ? translatedSoap : soapNote;

      // Create PDF directly without using html2canvas
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      // Add title
      pdf.setFontSize(20);
      pdf.setTextColor(51, 51, 51); // #333333
      pdf.text("SOAP Note", 105, 20, { align: "center" });

      // Add timestamp
      pdf.setFontSize(10);
      pdf.setTextColor(102, 102, 102); // #666666
      pdf.text(`Generated on ${new Date().toLocaleString()}`, 200, 30, {
        align: "right",
      });

      // Helper function to add a section
      const addSection = (title, content, yPosition) => {
        // Add section title
        pdf.setFontSize(16);
        pdf.setTextColor(37, 99, 235); // #2563eb
        pdf.text(title, 20, yPosition);

        // Add section content with text wrapping
        pdf.setFontSize(12);
        pdf.setTextColor(51, 51, 51); // #333333

        // Split text into lines that fit the page width
        const maxWidth = 170;
        const textLines = pdf.splitTextToSize(content || "N/A", maxWidth);

        // Add text with proper spacing
        pdf.text(textLines, 20, yPosition + 10);

        // Return the new Y position after this section (for next section)
        return yPosition + 10 + textLines.length * 7;
      };

      // Add each section
      let currentY = 40;
      currentY = addSection("SUBJECTIVE", noteContent.subjective, currentY);

      // Check if we need a new page before adding objective
      if (currentY > 250) {
        pdf.addPage();
        currentY = 20;
      }
      currentY = addSection("OBJECTIVE", noteContent.objective, currentY);

      // Check if we need a new page before adding assessment
      if (currentY > 250) {
        pdf.addPage();
        currentY = 20;
      }
      currentY = addSection("ASSESSMENT", noteContent.assessment, currentY);

      // Check if we need a new page before adding plan
      if (currentY > 250) {
        pdf.addPage();
        currentY = 20;
      }
      currentY = addSection("PLAN", noteContent.plan, currentY);

      // Add footer on the last page
      pdf.setFontSize(10);
      pdf.setTextColor(102, 102, 102); // #666666
      pdf.text("MedScript - Clinical Documentation Assistant", 200, 280, {
        align: "right",
      });

      // Generate filename with date
      const date = new Date();
      const filename = `SOAP_Note_${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}.pdf`;

      // Save the PDF - this triggers browser download
      pdf.save(filename);

      toast.success("PDF exported successfully", {
        description: `Your SOAP note has been saved as ${filename}`,
      });
    } catch (error) {
      console.error("Error exporting PDF:", error);
      toast.error("Failed to export PDF", {
        description: "Please try again or copy the text instead.",
      });
    }
  }, [soapNote, translatedSoap, inTranslatedMode]);

  return {
    exportToPdf,
  };
}
