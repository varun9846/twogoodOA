import pandas as pd

# Load your data (assuming a CSV with columns 'url' and 'visit_count')
df = pd.read_csv('D:/Projects/LI VSG/Hosts/most_visited_hosts_vlan_648.log')
print(df)
# Function to extract domain from a URL or domain/IP address
def extract_domain(x):
    if '/' in x:
        return x.split('/')[2]  # Extract domain from URL
    return x  # If no '/', assume it's already a domain/IP

# Apply the function to extract domains
df['domain'] = df['host'].apply(extract_domain)

# Aggregate visit counts by domain
df_aggregated = df.groupby('domain')['visit_count'].sum().reset_index()

# Sort by the total visit count
df_sorted = df_aggregated.sort_values(by='visit_count', ascending=False)

# Display the sorted result
print(df_sorted)