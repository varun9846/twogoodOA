#!/bin/bash

# Print start message
echo "[$(date '+%Y-%m-%d %H:%M:%S')] Starting SMS report API call..."

# Make the API call without printing response
curl -sk -X POST "http://localhost:3055/api/reports/sms/byVlan" \
  -H "Content-Type: application/json" \
  -d '{
        "vlans": [389, 213, 623, 233, 234, 518],
        "toEmail": "nadir.patel@zainomantel.com",
        "ccEmails": "nadir.patel@omantel.om, dalpat.singhvi@omantel.om, Turki.Busafi@omantel.om, Asim.Imdad@omantel.om, rajesh@simpra.om, ali.hamdi@omantel.om, Taha.AlRaisi@omantel.om, mohamed.busaidi@omantel.om, manu@simpra.om, salman@simpra.om, athira@simpra.om, shabib.maamari@omantel.om, ruqaiya.rashdi@omantel.om, mazin.battashi@omantel.om, ahmed.maamri2@omantel.om"
      }' > /dev/null 2>&1

# Completion message
echo "[$(date '+%Y-%m-%d %H:%M:%S')] API call finished."

#Call APi Every 5 mins
#*/5 * * * * /data/scripts/callDailySMSReportAPI.sh >> /var/log/cms/sms_report.log 2>&1

#script to run once every day at midnight (00:00).
#0 0 * * * /data/scripts/callDailySMSReportAPI.sh >> /var/log/cms/sms_report.log 2>&1

