import * as XLSX from "xlsx/xlsx.mjs";
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { getAllSubmissions } from './submissionStore';

export const exportAllData = async () => {
    try {
        const submissions = await getAllSubmissions();

        if (submissions.length === 0) {
            alert("No submission data available to export.");
            return;
        }

        const zip = new JSZip();
        const root = zip.folder("vibrant_india_awards_data");
        const proofs = root?.folder("payment_proofs");

        // Prepare Excel Structure
        const excelData = submissions.map((s, idx) => ({
            'Serial No': idx + 1,
            'Submission Date': new Date(s.timestamp).toLocaleString(),
            'Company Name': s.companyName,
            'Contact Person': s.contactPerson,
            'Mobile': s.mobile,
            'Email': s.email,
            'City': s.city,
            'Website': s.website || '-',
            'GSTIN': s.gst || '-',
            'Awards Selected': s.selectedAwards.join(', '),
            'Total Awards': s.selectedAwards.length,
            'Transaction ID': s.transactionId,
            'Payment Receipt': `${s.companyName.replace(/[^a-z0-9]/gi, '_')}_${s.transactionId}.jpg`
        }));

        // Build Excel File
        const ws = XLSX.utils.json_to_sheet(excelData);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Nominations");
        const xBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
        root?.file("Nominations_Summary.xlsx", xBuffer);

        // Add Proof Images
        for (const s of submissions) {
            if (s.paymentProof) {
                const safeName = s.companyName.replace(/[^a-z0-9]/gi, '_');
                proofs?.file(`${safeName}_${s.transactionId}.jpg`, s.paymentProof);
            }
        }

        // Export Zip
        const content = await zip.generateAsync({ type: "blob" });
        const date = new Date().toISOString().split('T')[0];
        saveAs(content, `VIA_Awards_Export_${date}.zip`);

        console.log(`exported ${submissions.length} submissions.`);
    } catch (err) {
        console.error("Export Error:", err);
        alert("Failed to export data. Please check the console for details.");
    }
};

