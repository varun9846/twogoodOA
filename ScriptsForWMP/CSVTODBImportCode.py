import psycopg2
from psycopg2 import sql
import pandas as pd
import io
import os

print("Current working directory:", os.getcwd())

print("Files in current directory:")
print(os.listdir())

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
CSV_PATH = os.path.join(BASE_DIR, "Session Logs 01-01-2009.csv")
# --------------------------------------------------
# Connection details
# --------------------------------------------------
HOST = "localhost"
PORT = 15432
USER = "postgres"
PASSWORD = "Simpra@2025"
DBNAME = "session_logs_db"


# --------------------------------------------------
# 1. Ensure database exists
# --------------------------------------------------
def ensure_database():
    conn = psycopg2.connect(
        host=HOST,
        port=PORT,
        user=USER,
        password=PASSWORD,
        dbname="postgres"
    )
    conn.autocommit = True
    cur = conn.cursor()

    cur.execute("SELECT 1 FROM pg_database WHERE datname = %s", (DBNAME,))
    exists = cur.fetchone() is not None

    if not exists:
        print(f"Database {DBNAME} not found. Creating...")
        cur.execute(sql.SQL("CREATE DATABASE {}").format(sql.Identifier(DBNAME)))
        print(f"Database {DBNAME} created.")
    else:
        print(f"Database {DBNAME} already exists.")

    cur.close()
    conn.close()

# --------------------------------------------------
# 2. Create table
# --------------------------------------------------
def create_table(conn):
    cur = conn.cursor()
    create_table_sql = """
    CREATE TABLE IF NOT EXISTS session_logs_2025 (
        id BIGSERIAL PRIMARY KEY,
        "Logged In" TIMESTAMP,
        "Login Duration" INTEGER,
        "Authentication Type" TEXT,
        "User ID" TEXT,
        "MAC Address" TEXT,
        "IP Address" TEXT,
        "VLAN" TEXT,
        "Input Octets" BIGINT,
        "Output Octets" BIGINT,
        "Input Packets" BIGINT,
        "Output Packets" BIGINT
    );
    """
    cur.execute(create_table_sql)
    conn.commit()
    cur.close()
    print("Table session_logs_2025 is ready.")

# --------------------------------------------------
# 3. Load CSV, convert year 2009 → 2025, COPY into DB
# --------------------------------------------------
def copy_csv(conn):
    print("Reading CSV...")
    df = pd.read_csv(CSV_PATH)

    print("Converting dates from 2009 → 2025...")
    # Convert "Logged In" to datetime with dayfirst=True
    df["Logged In"] = pd.to_datetime(df["Logged In"], dayfirst=True)

    # Replace year 2009 with 2025
    df["Logged In"] = df["Logged In"].apply(lambda d: d.replace(year=2025))

    # Convert DataFrame back to CSV in memory
    buffer = io.StringIO()
    df.to_csv(buffer, index=False)
    buffer.seek(0)

    cur = conn.cursor()

    # Ensure date format DMY
    cur.execute("SET datestyle = 'ISO, DMY';")

    copy_sql = """
    COPY session_logs_2025 (
        "Logged In",
        "Login Duration",
        "Authentication Type",
        "User ID",
        "MAC Address",
        "IP Address",
        "VLAN",
        "Input Octets",
        "Output Octets",
        "Input Packets",
        "Output Packets"
    )
    FROM STDIN WITH (FORMAT csv, HEADER true)
    """

    print("Copying modified CSV into PostgreSQL...")
    cur.copy_expert(copy_sql, buffer)

    conn.commit()
    cur.close()
    print("CSV data loaded successfully.")

# --------------------------------------------------
# 4. Create indexes
# --------------------------------------------------
def create_indexes(conn):
    cur = conn.cursor()
    indexes = [
        """CREATE INDEX IF NOT EXISTS idx_session_logs_2025_logged_in
           ON session_logs_2025 ("Logged In");""",
        """CREATE INDEX IF NOT EXISTS idx_session_logs_2025_user_id
           ON session_logs_2025 ("User ID");""",
        """CREATE INDEX IF NOT EXISTS idx_session_logs_2025_ip_address
           ON session_logs_2025 ("IP Address");""",
        """CREATE INDEX IF NOT EXISTS idx_session_logs_2025_mac_address
           ON session_logs_2025 ("MAC Address");"""
    ]

    for stmt in indexes:
        cur.execute(stmt)

    conn.commit()
    cur.close()
    print("Indexes created.")

# --------------------------------------------------
# Main
# --------------------------------------------------
if __name__ == "__main__":
    ensure_database()

    conn = psycopg2.connect(
        host=HOST,
        port=PORT,
        user=USER,
        password=PASSWORD,
        dbname=DBNAME
    )

    try:
        create_table(conn)
        copy_csv(conn)
        create_indexes(conn)
    finally:
        conn.close()

    print("All done!")
