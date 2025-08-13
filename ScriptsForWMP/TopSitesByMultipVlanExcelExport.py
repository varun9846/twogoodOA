import re
import pandas as pd
from collections import defaultdict
from tqdm import tqdm
import os

# === CONFIG ===
log_file = r'/Users/salman/Data/Documents - Salman’s MacBook Pro/Projects/Simpra/Omantel/LI Syslog 1/wattayah.log-20250729'  # Path to your log file
vlan_list_file = r'/Users/salman/Data/Documents - Salman’s MacBook Pro/Projects/Simpra/Omantel/Reports/PDO/vlan_list_for_li.csv'  # CSV with columns: vlan_number,vlan_name
output_excel = r'/Users/salman/Data/Documents - Salman’s MacBook Pro/Projects/Simpra/Omantel/Reports/PDO/top_sites_per_camp.xlsx'


# Regex patterns
vlan_pattern = re.compile(r'(IF|OF)=eth0\.(\d+)')
host_pattern = re.compile(r'HOST=([\S]+)')

# -----------------------------
# LOAD VLAN LIST
# -----------------------------
vlans = []
with open(vlan_list_file, 'r') as f:
    for line in f:
        vlan_number, vlan_name = line.strip().split(',')
        vlans.append((vlan_number, vlan_name))

# Dict of counters for each VLAN
vlan_host_counts = {vlan_number: defaultdict(int) for vlan_number, _ in vlans}

# -----------------------------
# COUNT TOTAL LINES (for tqdm)
# -----------------------------
print("Counting total lines for progress bar...")
with open(log_file, 'rb') as f:
    total_lines = sum(1 for _ in f)

# -----------------------------
# PROCESS LOG FILE
# -----------------------------
print(f"Processing {total_lines:,} lines from {log_file}...\n")

with open(log_file, 'r', errors='ignore') as file:
    for line in tqdm(file, total=total_lines, unit="lines"):
        vlan_match = vlan_pattern.search(line)
        if vlan_match:
            vlan_number = vlan_match.group(2)
            if vlan_number in vlan_host_counts:
                host_match = host_pattern.search(line)
                if host_match:
                    host = host_match.group(1).lower()
                    if host:  # Only count non-empty
                        vlan_host_counts[vlan_number][host] += 1

# -----------------------------
# WRITE TO EXCEL
# -----------------------------
with pd.ExcelWriter(output_excel, engine="xlsxwriter") as writer:
    for vlan_number, vlan_name in vlans:
        host_counts = vlan_host_counts[vlan_number]
        df = pd.DataFrame(list(host_counts.items()), columns=['Host', 'Visit_Count'])
        df['Base_Domain'] = df['Host'].apply(lambda h: '.'.join(h.split('.')[-2:]) if '.' in h else h)
        df_grouped = df.groupby('Base_Domain', as_index=False)['Visit_Count'].sum()
        df_grouped = df_grouped.sort_values(by='Visit_Count', ascending=False)
        df_grouped.to_excel(writer, sheet_name=vlan_name[:31], index=False)  # Excel sheet name limit = 31 chars

print(f"\n✅ Report saved to {output_excel}")
