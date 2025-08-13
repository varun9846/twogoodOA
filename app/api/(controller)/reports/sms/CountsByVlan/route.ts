// @ts-nocheck
import { NextRequest, NextResponse } from "next/server";
import puppeteer from "puppeteer";
import { csv2json } from "json-2-csv";
import { sendMailWithAttachment } from "@/app/core/services/mailService";
import { getCountFromAntlabsLogTableByVlan } from "@/app/api/sendQuick/methods";

// To Generate SMS Count Report by vlans
export async function POST(request: NextRequest) {
  try {
    console.log("POST /api/reports/sms/CountsByVlan - started");

    const body = await request.formData();
    const csvFile = body.get("csv") as File;
    const toEmail = body.get("toEmail")?.toString() || ""; // optional now
    const ccEmails = body.get("ccEmails")?.toString() || ""; // optional now
    const viewBy = body.get("viewBy")?.toString() || "day"; // day, hour, or month
    const startDate = body.get("startDate")?.toString() || "";
    const endDate = body.get("endDate")?.toString() || "";

    if (!csvFile || !startDate || !endDate) {
      console.error("Missing required inputs:", {
        csvFile,
        startDate,
        endDate
      });
      return NextResponse.json(
        { error: "Missing required inputs (csv, startDate, endDate)" },
        { status: 400 }
      );
    }

    const SMS_REPORT_DIR = process.env.SMS_REPORT_DIR;
    if (!SMS_REPORT_DIR) {
      console.error("SMS_REPORT_DIR env variable is not set!");
      return NextResponse.json(
        { error: "SMS_REPORT_DIR env variable is not set!" },
        { status: 500 }
      );
    }

    // Parse CSV using json-2-csv
    const buffer = Buffer.from(await csvFile.arrayBuffer());
    const csvString = buffer.toString();

    let records;
    try {
      records = await csv2json(csvString, {
        trimHeaderFields: true,
        trimFieldValues: true
      });
      console.log(`Parsed ${records.length} CSV records`);
    } catch (error: any) {
      console.error("CSV parse error:", error);
      return NextResponse.json(
        { error: "CSV parse error", details: error.message },
        { status: 400 }
      );
    }

    const vlanMap: Record<string, string> = {};
    const vlanIds: string[] = [];

    for (const row of records) {
      let vlan = row["Vlan"]?.toString().trim();
      const name = row["Owner Name"]?.toString().trim();
      if (vlan && name) {
        vlan = `eth0.${vlan}`;
        vlanMap[vlan] = name;
        vlanIds.push(vlan);
      }
    }
    console.log("Extracted VLANs:", vlanIds);

    const data = await getCountFromAntlabsLogTableByVlan(
      vlanIds,
      startDate,
      endDate,
      viewBy
    );

    const htmlReport = generateHtmlReport(
      data,
      vlanMap,
      viewBy,
      startDate,
      endDate
    );

    // Build full pdf path including filename
    const fileName = `VLAN_REPORT_${Date.now()}.pdf`;
    const pdfPath = `${SMS_REPORT_DIR}/${fileName}`;
    console.log("Saving PDF to:", pdfPath);

    const browser = await puppeteer.launch({
      args: ["--no-sandbox", "--disable-setuid-sandbox"]
    });
    const page = await browser.newPage();
    await page.setContent(htmlReport, { waitUntil: "networkidle0" });
    await page.pdf({ path: pdfPath, format: "A4" });
    await browser.close();
    console.log("PDF generation complete");

    if (toEmail) {
      console.log("Sending email to:", toEmail);
      await sendMailWithAttachment({
        to: toEmail,
        cc: ccEmails,
        subject: `VLAN Usage Report (${startDate} to ${endDate})`,
        text: `Attached is the VLAN usage report grouped by ${viewBy}.`,
        attachments: [{ filename: fileName, path: pdfPath }]
      });
      console.log("Email sent successfully");
    } else {
      console.log("Email skipped as no toEmail provided");
    }

    return new NextResponse(
      toEmail
        ? "PDF report generated and emailed successfully"
        : "PDF report generated successfully (email skipped)",
      { status: 201 }
    );
  } catch (error: any) {
    console.error(
      "Unhandled error in POST /api/reports/sms/CountsByVlan:",
      error
    );
    return NextResponse.json(
      {
        error: "Internal server error",
        details: error.message || error.toString()
      },
      { status: 500 }
    );
  }
}

function generateHtmlReport(
  data: any[],
  vlanMap: Record<string, string>,
  viewBy: string,
  start: string,
  end: string
) {
  const title = `SMS Report by ${viewBy.toUpperCase()}`;
  const dateRange = `${start} to ${end}`;

  const vlanIds = Object.keys(vlanMap);
  const vlanWithData: string[] = [];
  const vlanWithoutData: string[] = [];

  // Categorize VLANs based on whether they have entries
  for (const vlan of vlanIds) {
    const entries = data.filter((d) => d.vlan_id === vlan);
    const total = entries.reduce((sum, entry) => sum + Number(entry.total), 0);
    if (total > 0) {
      vlanWithData.push(`${vlan} (${vlanMap[vlan]})`);
    } else {
      vlanWithoutData.push(`${vlan} (${vlanMap[vlan]})`);
    }
  }

  let html = `
    <style>
      body {
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        color: #333;
        margin: 40px;
      }

      header {
        background: linear-gradient(90deg, #0077b6, #00b4d8);
        color: white;
        padding: 20px;
        border-radius: 8px;
        text-align: center;
        margin-bottom: 30px;
      }

      header h1 {
        margin: 0;
        font-size: 24px;
      }

      header p {
        margin: 5px 0 0;
        font-size: 14px;
      }

      section.stats {
        margin-bottom: 40px;
      }

      .vlan-list {
        font-size: 13px;
        margin-bottom: 10px;
      }

      h3.section-title {
        margin: 30px 0 10px;
        color: #023047;
        border-bottom: 2px solid #ccc;
        padding-bottom: 5px;
      }

      table {
        width: 100%;
        border-collapse: collapse;
        margin-bottom: 30px;
        font-size: 13px;
      }

      th, td {
        padding: 10px;
        border: 1px solid #ddd;
        text-align: center;
      }

      thead {
        background-color: #f0f4f8;
      }

      tfoot {
        background-color: #f9f9f9;
        font-weight: bold;
      }

      tbody tr:nth-child(even) {
        background-color: #f9fbfc;
      }

      tbody tr:nth-child(odd) {
        background-color: #ffffff;
      }
    </style>

    <header>
      <h1>${title}</h1>
      <p>Date Range: ${dateRange}</p>
    </header>

    <section class="stats">
      <p><strong>Total VLANs:</strong> ${vlanIds.length}</p>
      <p><strong>VLANs with data:</strong> ${vlanWithData.length}</p>
      <p class="vlan-list">${vlanWithData.join(", ")}</p>
      <p><strong>VLANs with zero data:</strong> ${vlanWithoutData.length}</p>
      <p class="vlan-list">${vlanWithoutData.join(", ")}</p>
    </section>
  `;

  // Summary Table
  html += `
    <h3 class="section-title">Summary</h3>
    <table>
      <thead>
        <tr>
          <th>VLAN</th>
          <th>Owner Name</th>
          <th>Total Count</th>
        </tr>
      </thead>
      <tbody>
  `;

  for (const vlan of vlanIds) {
    const entries = data.filter((d) => d.vlan_id === vlan);
    const totalCount = entries.reduce(
      (sum, entry) => sum + Number(entry.total),
      0
    );
    html += `
      <tr>
        <td>${vlan}</td>
        <td>${vlanMap[vlan]}</td>
        <td>${totalCount}</td>
      </tr>
    `;
  }

  html += `</tbody></table>`;

  // Per VLAN Detailed Tables
  for (const vlan of vlanIds) {
    const entries = data.filter((d) => d.vlan_id === vlan);
    if (entries.length === 0) continue;

    const totalCount = entries.reduce(
      (sum, entry) => sum + Number(entry.total),
      0
    );

    html += `
      <h3 class="section-title">${vlanMap[vlan]} (VLAN: ${vlan})</h3>
      <table>
        <thead>
          <tr>
            <th>${viewBy.toUpperCase()}</th>
            <th>Count</th>
          </tr>
        </thead>
        <tbody>
    `;

    for (const entry of entries) {
      html += `<tr><td>${entry.date}</td><td>${entry.total}</td></tr>`;
    }

    html += `
        </tbody>
        <tfoot>
          <tr><td>Total</td><td>${totalCount}</td></tr>
        </tfoot>
      </table>
    `;
  }

  return html;
}

// function generateHtmlReport(
//   data: any[],
//   vlanMap: Record<string, string>,
//   viewBy: string,
//   start: string,
//   end: string
// ) {
//   const title = `SMS Report by ${viewBy.toUpperCase()}`;
//   const dateRange = `${start} to ${end}`;

//   let html = `
//     <style>
//       body {
//         font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
//         color: #333;
//         margin: 40px;
//       }

//       header {
//         background: linear-gradient(90deg, #0077b6, #00b4d8);
//         color: white;
//         padding: 20px;
//         border-radius: 8px;
//         text-align: center;
//         margin-bottom: 40px;
//       }

//       header h1 {
//         margin: 0;
//         font-size: 24px;
//         letter-spacing: 1px;
//       }

//       header p {
//         margin: 5px 0 0;
//         font-size: 14px;
//       }

//       table {
//         width: 100%;
//         border-collapse: collapse;
//         margin-bottom: 40px;
//         font-size: 13px;
//       }

//       th, td {
//         padding: 10px;
//         border: 1px solid #ddd;
//         text-align: center;
//       }

//       thead {
//         background-color: #f0f4f8;
//       }

//       tfoot {
//         background-color: #f9f9f9;
//         font-weight: bold;
//       }

//       tbody tr:nth-child(even) {
//         background-color: #f9fbfc;
//       }

//       tbody tr:nth-child(odd) {
//         background-color: #ffffff;
//       }

//       h3.section-title {
//         margin: 30px 0 10px;
//         color: #023047;
//         border-bottom: 2px solid #ccc;
//         padding-bottom: 5px;
//       }
//     </style>

//     <header>
//       <h1>${title}</h1>
//       <p>Date Range: ${dateRange}</p>
//     </header>
//   `;

//   // Summary Table
//   html += `
//     <h3 class="section-title">Summary</h3>
//     <table>
//       <thead>
//         <tr>
//           <th>VLAN</th>
//           <th>Owner Name</th>
//           <th>Total Count</th>
//         </tr>
//       </thead>
//       <tbody>
//   `;

//   for (const vlan of Object.keys(vlanMap)) {
//     const entries = data.filter((d) => d.vlan_id === vlan);
//     const totalCount = entries.reduce(
//       (sum, entry) => sum + Number(entry.total),
//       0
//     );
//     html += `
//       <tr>
//         <td>${vlan}</td>
//         <td>${vlanMap[vlan]}</td>
//         <td>${totalCount}</td>
//       </tr>
//     `;
//   }

//   html += `</tbody></table>`;

//   // Per VLAN Detailed Tables
//   for (const vlan of Object.keys(vlanMap)) {
//     const entries = data.filter((d) => d.vlan_id === vlan);
//     if (entries.length === 0) continue;

//     const totalCount = entries.reduce(
//       (sum, entry) => sum + Number(entry.total),
//       0
//     );

//     html += `
//       <h3 class="section-title">${vlanMap[vlan]} (VLAN: ${vlan})</h3>
//       <table>
//         <thead>
//           <tr>
//             <th>${viewBy.toUpperCase()}</th>
//             <th>Count</th>
//           </tr>
//         </thead>
//         <tbody>
//     `;

//     for (const entry of entries) {
//       html += `<tr><td>${entry.date}</td><td>${entry.total}</td></tr>`;
//     }

//     html += `
//         </tbody>
//         <tfoot>
//           <tr><td>Total</td><td>${totalCount}</td></tr>
//         </tfoot>
//       </table>
//     `;
//   }

//   return html;
// }
