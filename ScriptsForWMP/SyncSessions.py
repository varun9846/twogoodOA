import requests
import time
import datetime

# Constants
API_ENDPOINT = "http://localhost:3000/api/asp/sessions/sync"
START_DATE = "2024-08-04 00:00:00"
END_DATE = "2024-08-10 23:59:59"
MAX_RECORDS = 10000
INITIAL_INTERVAL_HOURS = 2

# "vlans": [642, 643, 644, 662],
# Function to call the API
def fetch_data(from_datetime, to_datetime):
    payload = {
        "fromDate": from_datetime,
        "toDate": to_datetime,
        "page": 0,
        "pageSize": MAX_RECORDS,
        "vlan": "662"
    }
    response = requests.post(API_ENDPOINT, json=payload)
    return response.json()

# Function to sync data
def sync_data(start_date, end_date):
    interval = datetime.timedelta(hours=INITIAL_INTERVAL_HOURS)
    from_datetime = datetime.datetime.strptime(start_date, "%Y-%m-%d %H:%M:%S")
    end_datetime = datetime.datetime.strptime(end_date, "%Y-%m-%d %H:%M:%S")
    failed_records_report = []

    while from_datetime < end_datetime:
        to_datetime = from_datetime + interval
        to_datetime_str = to_datetime.strftime("%Y-%m-%d %H:%M:%S")
        from_datetime_str = from_datetime.strftime("%Y-%m-%d %H:%M:%S")

        print(f"Fetching data from {from_datetime_str} to {to_datetime_str}")
        try:
            result = fetch_data(from_datetime_str, to_datetime_str)
            data = result.get('data')

            print(f"Data {result.get('error')} {(result.get('error') == False)}")

            try:
                count = int(data.get('records'))  # Convert the string to an integer
            except ValueError:
                count = 0  # Handle the case where conversion fails, default to 0

            if count > MAX_RECORDS:
                print(f"More than {MAX_RECORDS} records found. Reducing interval.")
                interval /= 2  # Reduce the interval by half
                continue

            if result.get('error') == False:
                print(f"Successfully fetched {count} records.")
                failed_records_report.extend(result.get('failedRecords', []))
                from_datetime = to_datetime  # Move to the next interval
            else:
                print(f"Error: {result.get('message')}")
                failed_records_report.append({
                    "from_datetime": from_datetime_str,
                    "to_datetime": to_datetime_str,
                    "error": result.get('message')
                })
                break  # Break on error

        except Exception as e:
            print(f"Exception occurred: {str(e)}")
            failed_records_report.append({
                "from_datetime": from_datetime_str,
                "to_datetime": to_datetime_str,
                "error": str(e)
            })
            break

        time.sleep(10)  # Sleep between requests to avoid overwhelming the server

    return failed_records_report

# Run the sync
failed_records = sync_data(START_DATE, END_DATE)

# Report on failed records
if failed_records:
    print("Failed to sync the following records:")
    for record in failed_records:
        print(record)
else:
    print("All records synced successfully.")
