import requests
from datetime import datetime, timedelta
import urllib3

# Disable SSL warning (not recommended for production)
urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)

# API config
API_BASE = "https://85.154.22.146/api/"
API_PASSWORD = "admin"


def fetch_accounts(start, end):
    url = (
        f"{API_BASE}?op=account_get_all&api_password={API_PASSWORD}"
        f"&created_start={start.strftime('%Y-%m-%d 00:00:00')}"
        f"&created_end={end.strftime('%Y-%m-%d 00:00:00')}"
    )
    headers = {
        "User-Agent": "Mozilla/5.0",
    }
    response = requests.get(url, verify=False, headers=headers)

    if response.status_code != 200:
        print(f"[{start.date()}] Error fetching accounts:", response.text)
        return []

    lines = response.text.strip().splitlines()
    userids = []
    for line in lines:
        if line.startswith("record_"):
            fields = line.split(" = ")[1].split("|")
            if len(fields) >= 4:
                userids.append(fields[2])  # 'userid' field
    return userids


def delete_accounts(userids, date_str=""):
    if not userids:
        print(f"[{date_str}] No accounts to delete.")
        return

    batch_size = 50
    for i in range(0, len(userids), batch_size):
        batch = userids[i:i + batch_size]
        user_param = "|".join(batch)
        url = f"{API_BASE}?op=account_delete&api_password={API_PASSWORD}&userid={user_param}"
        print(f"[{date_str}] Deleting {len(batch)} accounts...")
        response = requests.get(url, verify=False)
        print(f"[{date_str}] Response:", response.text)


def delete_accounts_by_date_range(start_date, end_date):
    current_date = start_date
    while current_date < end_date:
        next_date = current_date + timedelta(days=1)
        print(f"\nProcessing accounts created on {current_date.strftime('%Y-%m-%d')}")
        userids = fetch_accounts(current_date, next_date)
        delete_accounts(userids, date_str=current_date.strftime('%Y-%m-%d'))
        current_date = next_date


# Example usage: Delete from Nov 14 to Nov 18 (exclusive of end date)
start = datetime(2025, 5, 1)
end = datetime(2025, 5, 20)
delete_accounts_by_date_range(start, end)
