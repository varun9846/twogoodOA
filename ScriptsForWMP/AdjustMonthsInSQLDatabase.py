import psycopg2
from calendar import monthrange

HOST = "localhost"
PORT = 15432
USER = "postgres"
PASSWORD = "Simpra@2025"
DBNAME = "session_logs_db"

def remap_to_oct_nov(ts):
    """
    Map any timestamp in 2025 to month 10 or 11:
    - odd months → October (10)
    - even months → November (11)
    Keeps time, adjusts day if needed.
    """
    if ts is None:
        return None

    target_month = 10 if ts.month % 2 == 1 else 11
    target_year = 2025  # just to be explicit

    # Clamp day to last day of target month (e.g. 31 → 30 in November)
    last_day = monthrange(target_year, target_month)[1]
    new_day = min(ts.day, last_day)

    return ts.replace(year=target_year, month=target_month, day=new_day)

def remap_logged_in_dates():
    conn = psycopg2.connect(
        host=HOST,
        port=PORT,
        user=USER,
        password=PASSWORD,
        dbname=DBNAME
    )
    cur = conn.cursor()

    # 1) Fetch all ids and timestamps
    cur.execute("""
        SELECT id, "Logged In"
        FROM session_logs_2025
        WHERE "Logged In" IS NOT NULL;
    """)
    rows = cur.fetchall()

    print(f"Found {len(rows)} rows to remap.")

    # 2) Build update list
    updates = []
    for row_id, logged_in in rows:
        new_ts = remap_to_oct_nov(logged_in)
        updates.append((new_ts, row_id))

    # 3) Apply updates in batches
    update_sql = """
        UPDATE session_logs_2025
        SET "Logged In" = %s
        WHERE id = %s;
    """

    batch_size = 1000
    for i in range(0, len(updates), batch_size):
        batch = updates[i:i+batch_size]
        cur.executemany(update_sql, batch)
        conn.commit()
        print(f"Updated {i + len(batch)} / {len(updates)} rows")

    cur.close()
    conn.close()
    print("Remap to October–November 2025 completed.")

if __name__ == "__main__":
    remap_logged_in_dates()
