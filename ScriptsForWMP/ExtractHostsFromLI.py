import re
from collections import Counter

#sed -n '100000,$p' wattayah.log | grep -E 'IF=eth583|OF=eth583' | head -n 5000 > sample5k.log
#head -n 3000 wattayah.log > sample.log

# Path to the log file
log_file = r'D:\Projects\LI VSG\sample90L.log'

# The target VLAN number to filter
target_vlan = '656'

# Initialize a Counter to track the number of visits for each HOST
host_counter = Counter()

# Regular expression patterns for matching the 'IF', 'OF', and 'HOST' fields
vlan_pattern = re.compile(r'(IF|OF)=eth0.(\d+)')
host_pattern = re.compile(r'HOST=([\S]+)')

# Open the log file and process each line
with open(log_file, 'r') as file:
    for line in file:
        # Search for VLAN in 'IF' or 'OF'
        match = vlan_pattern.search(line)
        if match:
            vlan_number = match.group(2)
            # Check if the VLAN matches the target VLAN
            if vlan_number == target_vlan:
                # Extract the HOST if a match is fo und
                host_match = host_pattern.search(line)
                if host_match:
                    host = host_match.group(1)
                    # Increment the count of the host visit
                    host_counter[host] += 1

# Sort hosts by the number of visits (in descending order) and write to a file
with open(f'D:/Projects/LI VSG/Hosts/most_visited_hosts_vlan_{target_vlan}.csv', 'w') as output_file:
    output_file.write(f'host,visit_count\n')
    for host, visit_count in host_counter.most_common():
        output_file.write(f'{host},{visit_count}\n')

print(f"Most visited hosts filtered by VLAN {target_vlan} extracted successfully!")
