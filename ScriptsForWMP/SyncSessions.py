import requests
import time
import datetime
from tqdm import tqdm

# Constants
API_ENDPOINT = "http://localhost:3000/api/asp/sessions/sync"
START_DATE = "2025-12-23 00:00:00"
END_DATE = "2026-01-01 00:00:00"
MAX_RECORDS = 10000
INITIAL_INTERVAL_HOURS = (1)

# 2025-12-22	91395
# 2025-12-21	91153
# 2025-12-20	81522
# 2025-12-19	83041
# 2025-12-18	90992
# 2025-12-17	95032
# 2025-12-16	93409
# 2025-12-15	89781


# Function to call the API
def fetch_data(from_datetime, to_datetime):
    payload = {
        "fromDate": from_datetime,
        "toDate": to_datetime,
        "page": 0,
        "pageSize": MAX_RECORDS,
        "vlan": [
            "null" # give "null" to pull data without vlan filter.

            # Ahli bank
            # 342,
            # 341,
            # 331,

            # 213, #Salalah Airport

            # 623,   #Mall of Oman
            # 234,    #City Centre Seeb
            # 233,    #City Centre Qurum
            # 518,    #City Centre Sohar

            # Khareef Salalah
            # 643,	#Omantel-Awqad-Park
            # 662,	#Omantel-ITIN-Park-New
            # 715,	#Awdhat-Almadhi-Salalah
            # 716,	#Omantel-Uptown
            # 717,    #Khareef Al - Haffa    Salalah
            # 718,    #Al - Marouj Salalah

            # LNG
            # 601, 604


            #Bank Sohar
            # 706, #Bank Sohar Al - Khuwair VLAN - 706
            # 707, #Bank Sohar Al - Khuwair Guest VLAN - 707
            # 708, #Bank Sohar Water Front VLAN - 708
            # 709 #Bank Sohar Water Front Guest - 709

            #PDO Camps
            # 656  # PDO Fahud Camp.
            # , 648  # PDO Marmul Camp.
            # , 649  # PDO Nimr Camp.
            # , 655  # PDO Rima Camp.
            # , 660  # PDO - Bhaja - Camp.
            # , 670  # PDO - Kawther - Camp.
            # , 658  # PDO - Lekhwair - Camp.
            # , 661  # PDO - Qran - Alam - Camp.
            # , 659  # PDO - Yabil - Camp.
            # , 648,  # PDO Marmul Camp

            #PDO-Tac
            # 704,  # PDO-TAC-Amaal-Extension-Camp
            # 702,  # PDO-TAC-Bahja-STS
            # 698,  # PDO-TAC-Qarnalam-IFM
            # 694,  # PDO-TAC-Marmul-IFM
            # 693,  # PDO-TAC-Marmul-Schlumberger
            # 703,  # PDO-TAC-Amal-Arabian-Industry
            # 700,  # PDO-TAC-Saih-Rawl-STS
            # 699,  # PDO-TAC-Saih-Rawl-Arabian-Ind
            # 696,  # PDO-TAC-Marmul-NCC
            # 695,  # PDO-TAC-Marmul-STS
            # 692,  # PDO-TAC-Marmul-Truck-Oman
            # 689,  # PDO-TAC-Nimr-STS
            # 690,  # PDO-TAC-Nimr-Al-Ghoubra
            # 684,  # PDO-TAC-Rima-Anwar-Sadad
            # 687,  # PDO-TAC-Nimr-Shaleem-Petroleum
            # 688,  # PDO-TAC-Nimr-Al-Haroosy
            # 686,  # PDO-TAC-Nimr-IFM
            # 685,  # PDO-TAC-Nimr-Rabua-Camp
            # 683,  # PDO-TAC-Nimr-Maha Jadit
            # 212,  # Markaz-Al-Bhaja
            # 697,  # PDO-TAC-Bahja-MTC
            # 675,  # PDO-TAC-Glafar-Camp
            # 680,  # PDO-TAC-Enerflex
            # 678,  # PDO-TAC-IFM-Rehab
            # 679,  # PDO-TAC-Arabian-Industry-Lekhwair
            # 677,  # PDO-TAC-Najed-Al-Ahlia-Camp
            # 673,  # PDO TAC-Haima-Camp-2
            # 672,  # PDO TAC-Haima-Camp-1
            # 669,  # PDO TAC-IFM-Kawther
            # 668,  # PDO TAC-Yabil-STS
            # 667,  # PDO TAC-Yabil-Arabian
            # 665,  # PDO TAC-Bahja-Power-TECH
            # 674,  # PDO TAC-Harweel-Arabian-Industry
            # 654,  # Fahud
            # 682,  # PDO-TAC-STS - Amal
            # 653,  # PDO TAC-Lekhwair-IFM
            # 652,  # Lekhwair
            # 676,  # PDO-TAC-Offset-2-Camp

        ]
    }

    response = requests.post(API_ENDPOINT, json=payload, verify=False)
    return response.json()

# Function to sync data
def sync_data(start_date, end_date):
    interval = datetime.timedelta(hours=INITIAL_INTERVAL_HOURS)
    from_datetime = datetime.datetime.strptime(start_date, "%Y-%m-%d %H:%M:%S")
    end_datetime = datetime.datetime.strptime(end_date, "%Y-%m-%d %H:%M:%S")

    # Data collectors
    failed_records_report = []
    total_records_collected = 0
    vlan_counts_total = {}

    while from_datetime < end_datetime:
        to_datetime = from_datetime + interval
        to_datetime_str = to_datetime.strftime("%Y-%m-%d %H:%M:%S")
        from_datetime_str = from_datetime.strftime("%Y-%m-%d %H:%M:%S")

        print(f"Fetching data from {from_datetime_str} to {to_datetime_str}")
        try:
            result = fetch_data(from_datetime_str, to_datetime_str)
            data = result.get('data')

            # Check for errors
            if result.get('error') == False:
                print(f"Success: {result.get('message')}")

                # Handle failed records if any
                failed_records = data.get('failedRecords', [])
                if failed_records:
                    print(f"Some sessions failed to store: {len(failed_records)} failed records.")
                    for failed_record in failed_records:
                        print(f"VLAN {failed_record['vlan']} error: {failed_record['error']}")
                        failed_records_report.append({
                            'vlan': failed_record['vlan'],
                            'error': failed_record['error'],
                            'from_datetime': from_datetime_str,
                            'to_datetime': to_datetime_str
                        })

                # Update VLAN counts
                vlan_counts = data.get('vlanCounts', {})
                if vlan_counts:
                    for vlan, count in vlan_counts.items():
                        vlan_counts_total[vlan] = vlan_counts_total.get(vlan, 0) + count
                        print(f"VLAN counts: {vlan} - {count}")

                # Update total records collected
                count = int(data.get('totalRecords', 0))
                total_records_collected += count
                print(f"Successfully fetched {count} records.")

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

        # time.sleep(30)  # Sleep between requests to avoid overwhelming the server
        # replace this part in your loop:
        # time.sleep(10)

        # with this:
        for _ in tqdm(range(5), desc="Waiting for next call", unit="s", leave=False):
            time.sleep(1)

    return failed_records_report, total_records_collected, vlan_counts_total


# Run the sync
failed_records, total_records_collected, vlan_counts_total = sync_data(START_DATE, END_DATE)

# Summary Report
print("\nSync Complete.\n")
print(f"Total records fetched: {total_records_collected}")
print("VLAN counts:")
for vlan, count in vlan_counts_total.items():
    print(f"VLAN {vlan}: {count} records")

if failed_records:
    print("\nFailed to sync the following records:")
    for record in failed_records:
        print(record)
else:
    print("\nAll records synced successfully.")
