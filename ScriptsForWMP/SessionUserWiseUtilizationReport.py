import psycopg2
import pandas as pd
from datetime import datetime, timedelta
import os
import time
from concurrent.futures import ThreadPoolExecutor, as_completed

# 🔹 Database config
DB_CONFIG = {
    "host": "localhost",
    "port": 5432,
    "dbname": "WMPDB_Dev",
    "user": "postgres",
    "password": "NXCpThfwt6DPQJKaw"
}

# # 🔹 VLANs
# vlans = {
#     658: "PDO - Lekhwair - Camp",
#     659: "PDO - Yabil - Camp",
#     660: "PDO - Bhaja - Camp",
#     661: "PDO - Qran - Alam - Camp",
#     670: "PDO - Kawther - Camp",
#     648: "PDO Marmul Camp",
#     649: "PDO Nimr Camp",
#     655: "PDO Rima Camp",
#     656: "PDO Fahud Camp",
#     212: "Markaz-Al-Bhaja"
#     # Add other VLANs as needed
# }

vlans = {
    # 658: "PDO - Lekhwair - Camp",
    # 659: "PDO - Yabil - Camp",
    # 660: "PDO - Bhaja - Camp",
    # 661: "PDO - Qran - Alam - Camp",
    # 670: "PDO - Kawther - Camp",
    # 648: "PDO Marmul Camp",
    # 649: "PDO Nimr Camp",
    # 655: "PDO Rima Camp",
    # 656: "PDO Fahud Camp",
    # 212: "Markaz-Al-Bhaja",

    # 652: "Lekhwair",
    # 653: "PDO TAC-Lekhwair-IFM",
    # 654: "Fahud",
    # 665: "PDO TAC-Bahja-Power-TECH",
    # 667: "PDO TAC-Yabil-Arabian",
    # 668: "PDO TAC-Yabil-STS",
    # 669: "PDO TAC-IFM-Kawther",
    # 672: "PDO TAC-Haima-Camp-1",
    # 673: "PDO TAC-Haima-Camp-2",
    # 674: "PDO TAC-Harweel-Arabian-Industry",
    # 675: "PDO-TAC-Glafar-Camp",

    # 676: "PDO-TAC-Offset-2-Camp",
    # 677: "PDO-TAC-Najed-Al-Ahlia-Camp",
    # 678: "PDO-TAC-IFM-Rehab",
    # 679: "PDO-TAC-Arabian-Industry-Lekhwair",
    # 680: "PDO-TAC-Enerflex",
    # 682: "PDO-TAC-STS - Amal",
    # 683: "PDO-TAC-Nimr-Maha Jadit",
    # 684: "PDO-TAC-Rima-Anwar-Sadad",
    # 685: "PDO-TAC-Nimr-Rabua-Camp",
    # 686: "PDO-TAC-Nimr-IFM",

    # 687: "PDO-TAC-Nimr-Shaleem-Petroleum",
    # 688: "PDO-TAC-Nimr-Al-Haroosy",
    # 689: "PDO-TAC-Nimr-STS",
    # 690: "PDO-TAC-Nimr-Al-Ghoubra",
    # 692: "PDO-TAC-Marmul-Truck-Oman",
    # 693: "PDO-TAC-Marmul-Schlumberger",
    # 694: "PDO-TAC-Marmul-IFM",
    # 695: "PDO-TAC-Marmul-STS",
    # 696: "PDO-TAC-Marmul-NCC",
    # 697: "PDO-TAC-Bahja-MTC",
    # 698: "PDO-TAC-Qarnalam-IFM",
    # 699: "PDO-TAC-Saih-Rawl-Arabian-Ind",
    # 700: "PDO-TAC-Saih-Rawl-STS",
    # 702: "PDO-TAC-Bahja-STS",
    # 703: "PDO-TAC-Amal-Arabian-Industry",
    # 704: "PDO-TAC-Amaal-Extension-Camp"
}

# 🔹 Excel output path
EXCEL_FILE = r"D:\Projects\Documentations\Omantel\Omantel Reports\PDO\March_to_August_User_Utilization_Report\vlan_sessions.xlsx"

# 🔹 Query template
QUERY_TEMPLATE = """
SELECT 
    se."sessionId",
    split_part(se."localId", '_', 1) AS "Phone",
    split_part(se."localId", '_', 2) AS "OTP",
    se."vlan",
    CASE 
        WHEN se."duration" >= 86400 THEN 
            (se."duration" / 86400)::text || ' days ' || ((se."duration" % 86400) / 3600)::text || ' hrs ' || ((se."duration" % 3600) / 60)::text || ' mins'
        WHEN se."duration" >= 3600 THEN 
            (se."duration" / 3600)::text || ' hrs ' || ((se."duration" % 3600) / 60)::text || ' mins'
        WHEN se."duration" >= 60 THEN 
            (se."duration" / 60)::text || ' mins'
        ELSE 
            se."duration"::text || ' secs'
    END AS "duration_human",
    ROUND((CASE WHEN se."download" ~ '^[0-9]+$' THEN se."download"::numeric ELSE 0 END) / (1024.0*1024*1024), 3) AS "download_GB",
    ROUND((CASE WHEN se."upload" ~ '^[0-9]+$' THEN se."upload"::numeric ELSE 0 END) / (1024.0*1024*1024), 3) AS "upload_GB",
    se."macAddress",
    se."ipAddress",
    se."device",
    se."browser",
    se."os",
    se."terminateCause",
    se."sessionStartDatetime",
    se."sessionStopDatetime"
FROM public."Session" AS se
WHERE se.vlan = '{vlan_id}'
AND se."sessionStartDatetime" BETWEEN '{start_date}' AND '{end_date}'
ORDER BY se."sessionStartDatetime" desc
"""

# 🔹 Chunk date ranges
def chunk_date_range(start, end, delta_days=160):
    current = start
    while current < end:
        chunk_end = min(current + timedelta(days=delta_days), end)
        yield current, chunk_end
        current = chunk_end

# 🔹 Fetch chunk
def fetch_chunk(vlan_id, start, end):
    conn = psycopg2.connect(**DB_CONFIG)
    query = QUERY_TEMPLATE.format(
        vlan_id=vlan_id,
        start_date=start.strftime('%Y-%m-%d %H:%M:%S'),
        end_date=end.strftime('%Y-%m-%d %H:%M:%S')
    )
    t0 = time.time()
    df = pd.read_sql_query(query, conn)
    conn.close()
    print(f"   {len(df)} rows fetched for VLAN {vlan_id} from {start} to {end} in {time.time()-t0:.2f}s")
    return df

# 🔹 Write VLAN data to Excel
def write_vlan_excel(vlan_id, vlan_name, df_total, start_date, end_date):
    sheet_name = f"{vlan_id}_{vlan_name}"
    info_df = pd.DataFrame({
        "Info": ["VLAN ID", "VLAN Name", "Date Range"],
        "Value": [vlan_id, vlan_name, f"{start_date} to {end_date}"]
    })

    if not os.path.exists(EXCEL_FILE):
        # First write (new file)
        with pd.ExcelWriter(EXCEL_FILE, engine='openpyxl', mode='w') as writer:
            info_df.to_excel(writer, sheet_name=sheet_name, index=False, startrow=0)
            df_total.to_excel(writer, sheet_name=sheet_name, index=False, startrow=len(info_df)+2)
    else:
        # Append to existing file
        with pd.ExcelWriter(EXCEL_FILE, engine='openpyxl', mode='a', if_sheet_exists='overlay') as writer:
            info_df.to_excel(writer, sheet_name=sheet_name, index=False, startrow=0)
            df_total.to_excel(writer, sheet_name=sheet_name, index=False, startrow=len(info_df)+2)

# 🔹 Process a single VLAN (fetch all chunks, merge, write)
def process_vlan(vlan_id, vlan_name, start_date, end_date, max_workers=12):
    print(f"\nProcessing VLAN {vlan_id} ({vlan_name})")
    chunks = list(chunk_date_range(start_date, end_date, delta_days=190))

    results = []
    with ThreadPoolExecutor(max_workers=max_workers) as executor:
        future_to_chunk = {executor.submit(fetch_chunk, vlan_id, c[0], c[1]): c for c in chunks}
        for future in as_completed(future_to_chunk):
            results.append(future.result())

    # Combine all chunks
    df_total = pd.concat(results, ignore_index=True)
    write_vlan_excel(vlan_id, vlan_name, df_total, start_date, end_date)
    print(f"✅ Done for VLAN {vlan_id} ({vlan_name})")

# 🔹 Main export
def export_vlan_sessions():
    start_date = datetime(2025, 3, 1)
    end_date = datetime(2025, 8, 24, 23, 59, 59)

    # Remove existing file if present
    if os.path.exists(EXCEL_FILE):
        os.remove(EXCEL_FILE)

    for vlan_id, vlan_name in vlans.items():
        process_vlan(vlan_id, vlan_name, start_date, end_date, max_workers=12)

    print("\nAll VLANs processed. Excel export completed.")

# 🔹 Entry point
if __name__ == "__main__":
    export_vlan_sessions()
