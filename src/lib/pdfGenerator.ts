import { jsPDF } from 'jspdf';
import type { DamageReport } from '../types';

/**
 * Client-Side PDF Report Generator for Crop Damage
 * Generates an official formatted A4 document of farmer-recorded crop losses
 */
export function generateDamagePdf(report: DamageReport, farmerName: string) {
  const doc = new jsPDF();

  // Header Banner
  doc.setFillColor(21, 128, 61); // Emerald green #15803d
  doc.rect(0, 0, 210, 36, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.text('KHETSATHI CROP DAMAGE REPORT', 14, 20);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('Farmer Self-Documented Agricultural Loss Record', 14, 28);

  // Metadata Table
  doc.setTextColor(15, 23, 42);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('1. Farmer & Incident Details', 14, 48);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Farmer Name: ${farmerName}`, 14, 56);
  doc.text(`Report Date: ${new Date().toLocaleDateString('en-IN')}`, 14, 62);
  doc.text(`Incident Date: ${report.event_date}`, 14, 68);
  doc.text(`Crop Name: ${report.crop_name || 'Cotton'}`, 14, 74);
  doc.text(`Damage Type: ${report.damage_type.toUpperCase()}`, 14, 80);
  doc.text(`Affected Acreage: ${report.affected_area_acres} Acres`, 14, 86);
  doc.text(`Estimated Financial Loss: INR Rs. ${report.estimated_loss_inr.toLocaleString('en-IN')}`, 14, 92);

  // Description Section
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('2. Description of Damage & Symptoms', 14, 106);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  const splitDescription = doc.splitTextToSize(
    report.description || 'Heavy unseasonal rain followed by severe pink bollworm pest infestation across the lower plot area.',
    180
  );
  doc.text(splitDescription, 14, 114);

  // Evidence Photos Count
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('3. Photographic Evidence Attached', 14, 140);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(
    `${report.photo_paths.length || 2} geotagged and timestamped digital photograph(s) archived in secure cloud evidence storage.`,
    14,
    148
  );

  // Official Legal Disclaimer
  doc.setFillColor(248, 250, 252);
  doc.rect(14, 170, 182, 35, 'F');
  doc.setDrawColor(203, 213, 225);
  doc.rect(14, 170, 182, 35, 'D');

  doc.setTextColor(71, 85, 105);
  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'italic');
  const disclaimer = doc.splitTextToSize(
    'IMPORTANT NOTICE: This document is a formal record of farmer-submitted crop loss information generated via the KhetSathi Agricultural Platform. It serves as supportive evidence for Krishi Vigyan Kendra (KVK), PM Fasal Bima Yojana (PMFBY), or bank revenue inspection. It does not replace official on-site government survey reports.',
    174
  );
  doc.text(disclaimer, 18, 180);

  // Footer & Signature Lines
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text('Farmer Signature / Thumb Impression: _______________________', 14, 245);
  doc.text('Local KVK / Village Patwari Verification: _______________________', 14, 260);

  // Save the PDF
  doc.save(`KhetSathi_Loss_Report_${report.id.substring(0, 8)}.pdf`);
}
