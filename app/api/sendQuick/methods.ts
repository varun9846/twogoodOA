// @ts-nocheck
import { NextRequest, NextResponse } from "next/server";
import pool from './db/db';
const usAreaCodesJson = JSON.stringify(require('@/app/core/json/usAreaCodes.json'));
const canadaAreaCodesJson = JSON.stringify(require('@/app/core/json/canadaAreaCodes.json'));

const data = {
  "sent": [
      {
          "vlan_id": "eth0.615",
          "sent_count": "2094"
      },
      {
          "vlan_id": "eth0.555",
          "sent_count": "294"
      },
      {
          "vlan_id": "eth0.151",
          "sent_count": "1070"
      },
      {
          "vlan_id": "eth0.821",
          "sent_count": "122"
      },
      {
          "vlan_id": "eth0.575",
          "sent_count": "220"
      },
      {
          "vlan_id": "eth0.1001",
          "sent_count": "6"
      },
      {
          "vlan_id": "eth0.597",
          "sent_count": "1216"
      },
      {
          "vlan_id": "eth0.361",
          "sent_count": "231"
      },
      {
          "vlan_id": "eth0.987",
          "sent_count": "32"
      },
      {
          "vlan_id": "eth0.806",
          "sent_count": "204"
      },
      {
          "vlan_id": "eth0.554",
          "sent_count": "50"
      },
      {
          "vlan_id": "eth0.618",
          "sent_count": "158"
      },
      {
          "vlan_id": "eth0.379",
          "sent_count": "604"
      },
      {
          "vlan_id": "eth0.538",
          "sent_count": "6488"
      },
      {
          "vlan_id": "eth0.588",
          "sent_count": "286"
      },
      {
          "vlan_id": "eth0.1023",
          "sent_count": "4"
      },
      {
          "vlan_id": "eth0.518",
          "sent_count": "2886"
      },
      {
          "vlan_id": "eth0.830",
          "sent_count": "6"
      },
      {
          "vlan_id": "eth0.607",
          "sent_count": "278"
      },
      {
          "vlan_id": "eth0.970",
          "sent_count": "94"
      },
      {
          "vlan_id": "eth0.580",
          "sent_count": "3"
      },
      {
          "vlan_id": "eth0.568",
          "sent_count": "337"
      },
      {
          "vlan_id": "eth0.591",
          "sent_count": "250"
      },
      {
          "vlan_id": "eth0.623",
          "sent_count": "26804"
      },
      {
          "vlan_id": "eth0.346",
          "sent_count": "1661"
      },
      {
          "vlan_id": "eth0.553",
          "sent_count": "134"
      },
      {
          "vlan_id": "eth0.569",
          "sent_count": "281"
      },
      {
          "vlan_id": "eth0.649",
          "sent_count": "484"
      },
      {
          "vlan_id": "eth0.625",
          "sent_count": "1142"
      },
      {
          "vlan_id": "eth0.565",
          "sent_count": "420"
      },
      {
          "vlan_id": "eth0.1008",
          "sent_count": "22"
      },
      {
          "vlan_id": "eth0.638",
          "sent_count": "134"
      },
      {
          "vlan_id": "eth0.613",
          "sent_count": "350"
      },
      {
          "vlan_id": "eth0.1009",
          "sent_count": "10"
      },
      {
          "vlan_id": "eth0.351",
          "sent_count": "74"
      },
      {
          "vlan_id": "eth0.584",
          "sent_count": "476"
      },
      {
          "vlan_id": "eth0.938",
          "sent_count": "284"
      },
      {
          "vlan_id": "eth0.559",
          "sent_count": "78"
      },
      {
          "vlan_id": "eth0.154",
          "sent_count": "157"
      },
      {
          "vlan_id": "eth0.583",
          "sent_count": "738"
      },
      {
          "vlan_id": "eth0.381",
          "sent_count": "344"
      },
      {
          "vlan_id": "eth0.259",
          "sent_count": "528"
      },
      {
          "vlan_id": "eth0.563",
          "sent_count": "350"
      },
      {
          "vlan_id": "eth0.233",
          "sent_count": "4110"
      },
      {
          "vlan_id": "eth0.1039",
          "sent_count": "4"
      },
      {
          "vlan_id": "eth0.331",
          "sent_count": "2986"
      },
      {
          "vlan_id": "eth0.804",
          "sent_count": "260"
      },
      {
          "vlan_id": "eth0.1041",
          "sent_count": "22"
      },
      {
          "vlan_id": "eth0.628",
          "sent_count": "4836"
      },
      {
          "vlan_id": "eth0.870",
          "sent_count": "28"
      },
      {
          "vlan_id": "eth0.974",
          "sent_count": "360"
      },
      {
          "vlan_id": "eth0.1036",
          "sent_count": "10"
      },
      {
          "vlan_id": "eth0.566",
          "sent_count": "452"
      },
      {
          "vlan_id": "eth0.380",
          "sent_count": "452"
      },
      {
          "vlan_id": "eth0.1019",
          "sent_count": "14"
      },
      {
          "vlan_id": "eth0.1000",
          "sent_count": "4"
      },
      {
          "vlan_id": "eth0",
          "sent_count": "2303"
      },
      {
          "vlan_id": "eth0.601",
          "sent_count": "276"
      },
      {
          "vlan_id": "eth0.136",
          "sent_count": "124"
      },
      {
          "vlan_id": "eth0.886",
          "sent_count": "368"
      },
      {
          "vlan_id": "eth0.1043",
          "sent_count": "2"
      },
      {
          "vlan_id": "eth0.594",
          "sent_count": "4"
      },
      {
          "vlan_id": "eth0.1052",
          "sent_count": "2"
      },
      {
          "vlan_id": "eth0.571",
          "sent_count": "1"
      },
      {
          "vlan_id": "eth0.634",
          "sent_count": "10288"
      },
      {
          "vlan_id": "eth0.164",
          "sent_count": "49"
      },
      {
          "vlan_id": "eth0.648",
          "sent_count": "588"
      },
      {
          "vlan_id": "eth0.109",
          "sent_count": "152"
      },
      {
          "vlan_id": "eth0.819",
          "sent_count": "94"
      },
      {
          "vlan_id": "eth0.600",
          "sent_count": "10"
      },
      {
          "vlan_id": "eth0.589",
          "sent_count": "158"
      },
      {
          "vlan_id": "eth0.595",
          "sent_count": "180"
      },
      {
          "vlan_id": "eth0.194",
          "sent_count": "260"
      },
      {
          "vlan_id": "",
          "sent_count": "132"
      },
      {
          "vlan_id": "eth0.539",
          "sent_count": "6566"
      },
      {
          "vlan_id": "eth0.576",
          "sent_count": "347"
      },
      {
          "vlan_id": "eth0.212",
          "sent_count": "2156"
      },
      {
          "vlan_id": "eth0.969",
          "sent_count": "90"
      },
      {
          "vlan_id": "eth0.234",
          "sent_count": "20470"
      },
      {
          "vlan_id": "eth0.517",
          "sent_count": "52"
      },
      {
          "vlan_id": "eth0.826",
          "sent_count": "178"
      },
      {
          "vlan_id": "eth0.1038",
          "sent_count": "2"
      },
      {
          "vlan_id": "eth0.1050",
          "sent_count": "2"
      },
      {
          "vlan_id": "eth0.392",
          "sent_count": "49"
      },
      {
          "vlan_id": "eth0.141",
          "sent_count": "154"
      },
      {
          "vlan_id": "eth0.1057",
          "sent_count": "2"
      },
      {
          "vlan_id": "eth0.562",
          "sent_count": "253"
      },
      {
          "vlan_id": "eth0.967",
          "sent_count": "180"
      },
      {
          "vlan_id": "eth0.273",
          "sent_count": "50844"
      },
      {
          "vlan_id": "eth0.1003",
          "sent_count": "6"
      },
      {
          "vlan_id": "eth0.303",
          "sent_count": "269"
      },
      {
          "vlan_id": "eth0.931",
          "sent_count": "208"
      },
      {
          "vlan_id": "eth0.611",
          "sent_count": "88"
      },
      {
          "vlan_id": "eth0.542",
          "sent_count": "3"
      },
      {
          "vlan_id": "eth0.1037",
          "sent_count": "4"
      },
      {
          "vlan_id": "eth0.213",
          "sent_count": "7509"
      },
      {
          "vlan_id": "eth0.376",
          "sent_count": "416"
      },
      {
          "vlan_id": "eth0.579",
          "sent_count": "216"
      },
      {
          "vlan_id": "eth0.561",
          "sent_count": "706"
      },
      {
          "vlan_id": "eth0.608",
          "sent_count": "440"
      },
      {
          "vlan_id": "eth0.955",
          "sent_count": "86"
      },
      {
          "vlan_id": "eth0.1028",
          "sent_count": "10"
      },
      {
          "vlan_id": "eth0.610",
          "sent_count": "56"
      },
      {
          "vlan_id": "eth0.375",
          "sent_count": "28"
      },
      {
          "vlan_id": "eth0.135",
          "sent_count": "437"
      },
      {
          "vlan_id": "eth0.627",
          "sent_count": "167"
      },
      {
          "vlan_id": "eth0.964",
          "sent_count": "166"
      },
      {
          "vlan_id": "eth0.590",
          "sent_count": "780"
      },
      {
          "vlan_id": "eth0.596",
          "sent_count": "479"
      },
      {
          "vlan_id": "eth0.621",
          "sent_count": "6"
      },
      {
          "vlan_id": "eth0.966",
          "sent_count": "100"
      },
      {
          "vlan_id": "eth0.867",
          "sent_count": "6"
      },
      {
          "vlan_id": "eth0.948",
          "sent_count": "694"
      },
      {
          "vlan_id": "eth0.962",
          "sent_count": "14"
      },
      {
          "vlan_id": "eth0.1044",
          "sent_count": "2"
      },
      {
          "vlan_id": "eth0.181",
          "sent_count": "172"
      },
      {
          "vlan_id": "eth0.132",
          "sent_count": "142"
      },
      {
          "vlan_id": "eth0.587",
          "sent_count": "468"
      },
      {
          "vlan_id": "eth0.947",
          "sent_count": "102"
      },
      {
          "vlan_id": "eth0.1033",
          "sent_count": "4"
      },
      {
          "vlan_id": "eth0.599",
          "sent_count": "38"
      },
      {
          "vlan_id": "eth0.574",
          "sent_count": "104"
      },
      {
          "vlan_id": "eth0.383",
          "sent_count": "534"
      },
      {
          "vlan_id": "eth0.631",
          "sent_count": "4"
      },
      {
          "vlan_id": "eth0.1055",
          "sent_count": "4"
      },
      {
          "vlan_id": "eth0.975",
          "sent_count": "112"
      },
      {
          "vlan_id": "eth0.592",
          "sent_count": "236"
      },
      {
          "vlan_id": "eth0.877",
          "sent_count": "2"
      },
      {
          "vlan_id": "eth0.567",
          "sent_count": "243"
      },
      {
          "vlan_id": "eth0.139",
          "sent_count": "110"
      },
      {
          "vlan_id": "eth0.316",
          "sent_count": "3927"
      },
      {
          "vlan_id": "eth0.315",
          "sent_count": "89"
      },
      {
          "vlan_id": "eth0.812",
          "sent_count": "2"
      },
      {
          "vlan_id": "eth0.803",
          "sent_count": "294"
      },
      {
          "vlan_id": "eth0.1053",
          "sent_count": "2"
      },
      {
          "vlan_id": "eth0.1045",
          "sent_count": "16"
      },
      {
          "vlan_id": "eth0.1011",
          "sent_count": "30"
      },
      {
          "vlan_id": "eth0.626",
          "sent_count": "447"
      },
      {
          "vlan_id": "eth0.814",
          "sent_count": "4"
      },
      {
          "vlan_id": "eth0.570",
          "sent_count": "87"
      },
      {
          "vlan_id": "eth0.382",
          "sent_count": "546"
      },
      {
          "vlan_id": "eth0.620",
          "sent_count": "20156"
      },
      {
          "vlan_id": "eth0.160",
          "sent_count": "193"
      },
      {
          "vlan_id": "eth0.612",
          "sent_count": "1140"
      },
      {
          "vlan_id": "eth0.377",
          "sent_count": "416"
      },
      {
          "vlan_id": "eth0.578",
          "sent_count": "258"
      },
      {
          "vlan_id": "eth0.585",
          "sent_count": "226"
      },
      {
          "vlan_id": "eth0.586",
          "sent_count": "124"
      },
      {
          "vlan_id": "eth0.609",
          "sent_count": "1608"
      },
      {
          "vlan_id": "eth0.128",
          "sent_count": "2082"
      },
      {
          "vlan_id": "eth0.593",
          "sent_count": "420"
      },
      {
          "vlan_id": "eth0.564",
          "sent_count": "238"
      },
      {
          "vlan_id": "eth0.296",
          "sent_count": "2734"
      },
      {
          "vlan_id": "eth0.560",
          "sent_count": "384"
      },
      {
          "vlan_id": "eth0.314",
          "sent_count": "218"
      },
      {
          "vlan_id": "eth0.378",
          "sent_count": "650"
      },
      {
          "vlan_id": "eth0.960",
          "sent_count": "68"
      },
      {
          "vlan_id": "eth0.192",
          "sent_count": "59"
      },
      {
          "vlan_id": "eth0.598",
          "sent_count": "482"
      },
      {
          "vlan_id": "eth0.241",
          "sent_count": "134"
      },
      {
          "vlan_id": "eth0.1034",
          "sent_count": "6"
      },
      {
          "vlan_id": "eth0.336",
          "sent_count": "2096"
      },
      {
          "vlan_id": "eth0.544",
          "sent_count": "711"
      },
      {
          "vlan_id": "eth0.604",
          "sent_count": "45"
      },
      {
          "vlan_id": "eth0.389",
          "sent_count": "76219"
      },
      {
          "vlan_id": "eth0.577",
          "sent_count": "565"
      },
      {
          "vlan_id": "eth0.858",
          "sent_count": "98"
      },
      {
          "vlan_id": "eth0.244",
          "sent_count": "3"
      }
  ],
  "failed": [
      {
          "vlan_id": "",
          "failed_count": "1"
      },
      {
          "vlan_id": "eth0",
          "failed_count": "8"
      },
      {
          "vlan_id": "eth0.128",
          "failed_count": "10"
      },
      {
          "vlan_id": "eth0.135",
          "failed_count": "8"
      },
      {
          "vlan_id": "eth0.139",
          "failed_count": "1"
      },
      {
          "vlan_id": "eth0.141",
          "failed_count": "1"
      },
      {
          "vlan_id": "eth0.151",
          "failed_count": "2"
      },
      {
          "vlan_id": "eth0.154",
          "failed_count": "1"
      },
      {
          "vlan_id": "eth0.192",
          "failed_count": "1"
      },
      {
          "vlan_id": "eth0.212",
          "failed_count": "16"
      },
      {
          "vlan_id": "eth0.213",
          "failed_count": "174"
      },
      {
          "vlan_id": "eth0.233",
          "failed_count": "20"
      },
      {
          "vlan_id": "eth0.234",
          "failed_count": "120"
      },
      {
          "vlan_id": "eth0.259",
          "failed_count": "10"
      },
      {
          "vlan_id": "eth0.273",
          "failed_count": "136"
      },
      {
          "vlan_id": "eth0.296",
          "failed_count": "10"
      },
      {
          "vlan_id": "eth0.315",
          "failed_count": "1"
      },
      {
          "vlan_id": "eth0.316",
          "failed_count": "16"
      },
      {
          "vlan_id": "eth0.331",
          "failed_count": "2"
      },
      {
          "vlan_id": "eth0.336",
          "failed_count": "6"
      },
      {
          "vlan_id": "eth0.346",
          "failed_count": "12"
      },
      {
          "vlan_id": "eth0.351",
          "failed_count": "1"
      },
      {
          "vlan_id": "eth0.361",
          "failed_count": "6"
      },
      {
          "vlan_id": "eth0.376",
          "failed_count": "2"
      },
      {
          "vlan_id": "eth0.378",
          "failed_count": "4"
      },
      {
          "vlan_id": "eth0.379",
          "failed_count": "2"
      },
      {
          "vlan_id": "eth0.381",
          "failed_count": "2"
      },
      {
          "vlan_id": "eth0.382",
          "failed_count": "2"
      },
      {
          "vlan_id": "eth0.383",
          "failed_count": "2"
      },
      {
          "vlan_id": "eth0.389",
          "failed_count": "3384"
      },
      {
          "vlan_id": "eth0.518",
          "failed_count": "32"
      },
      {
          "vlan_id": "eth0.538",
          "failed_count": "32"
      },
      {
          "vlan_id": "eth0.539",
          "failed_count": "26"
      },
      {
          "vlan_id": "eth0.544",
          "failed_count": "2"
      },
      {
          "vlan_id": "eth0.559",
          "failed_count": "2"
      },
      {
          "vlan_id": "eth0.560",
          "failed_count": "2"
      },
      {
          "vlan_id": "eth0.561",
          "failed_count": "5"
      },
      {
          "vlan_id": "eth0.562",
          "failed_count": "3"
      },
      {
          "vlan_id": "eth0.563",
          "failed_count": "6"
      },
      {
          "vlan_id": "eth0.564",
          "failed_count": "2"
      },
      {
          "vlan_id": "eth0.565",
          "failed_count": "1"
      },
      {
          "vlan_id": "eth0.566",
          "failed_count": "3"
      },
      {
          "vlan_id": "eth0.567",
          "failed_count": "2"
      },
      {
          "vlan_id": "eth0.568",
          "failed_count": "4"
      },
      {
          "vlan_id": "eth0.570",
          "failed_count": "5"
      },
      {
          "vlan_id": "eth0.574",
          "failed_count": "4"
      },
      {
          "vlan_id": "eth0.575",
          "failed_count": "5"
      },
      {
          "vlan_id": "eth0.576",
          "failed_count": "2"
      },
      {
          "vlan_id": "eth0.577",
          "failed_count": "5"
      },
      {
          "vlan_id": "eth0.578",
          "failed_count": "3"
      },
      {
          "vlan_id": "eth0.583",
          "failed_count": "6"
      },
      {
          "vlan_id": "eth0.584",
          "failed_count": "2"
      },
      {
          "vlan_id": "eth0.586",
          "failed_count": "2"
      },
      {
          "vlan_id": "eth0.587",
          "failed_count": "2"
      },
      {
          "vlan_id": "eth0.589",
          "failed_count": "2"
      },
      {
          "vlan_id": "eth0.590",
          "failed_count": "2"
      },
      {
          "vlan_id": "eth0.592",
          "failed_count": "2"
      },
      {
          "vlan_id": "eth0.593",
          "failed_count": "2"
      },
      {
          "vlan_id": "eth0.596",
          "failed_count": "2"
      },
      {
          "vlan_id": "eth0.597",
          "failed_count": "8"
      },
      {
          "vlan_id": "eth0.607",
          "failed_count": "6"
      },
      {
          "vlan_id": "eth0.608",
          "failed_count": "7"
      },
      {
          "vlan_id": "eth0.609",
          "failed_count": "2"
      },
      {
          "vlan_id": "eth0.611",
          "failed_count": "1"
      },
      {
          "vlan_id": "eth0.612",
          "failed_count": "2"
      },
      {
          "vlan_id": "eth0.615",
          "failed_count": "12"
      },
      {
          "vlan_id": "eth0.620",
          "failed_count": "114"
      },
      {
          "vlan_id": "eth0.623",
          "failed_count": "274"
      },
      {
          "vlan_id": "eth0.626",
          "failed_count": "1"
      },
      {
          "vlan_id": "eth0.627",
          "failed_count": "1"
      },
      {
          "vlan_id": "eth0.628",
          "failed_count": "34"
      },
      {
          "vlan_id": "eth0.634",
          "failed_count": "20"
      },
      {
          "vlan_id": "eth0.648",
          "failed_count": "6"
      },
      {
          "vlan_id": "eth0.649",
          "failed_count": "2"
      },
      {
          "vlan_id": "eth0.803",
          "failed_count": "2"
      },
      {
          "vlan_id": "eth0.806",
          "failed_count": "6"
      },
      {
          "vlan_id": "eth0.819",
          "failed_count": "2"
      },
      {
          "vlan_id": "eth0.821",
          "failed_count": "6"
      },
      {
          "vlan_id": "eth0.858",
          "failed_count": "4"
      },
      {
          "vlan_id": "eth0.886",
          "failed_count": "4"
      },
      {
          "vlan_id": "eth0.931",
          "failed_count": "2"
      },
      {
          "vlan_id": "eth0.938",
          "failed_count": "6"
      },
      {
          "vlan_id": "eth0.947",
          "failed_count": "2"
      },
      {
          "vlan_id": "eth0.948",
          "failed_count": "10"
      },
      {
          "vlan_id": "eth0.967",
          "failed_count": "4"
      },
      {
          "vlan_id": "eth0.975",
          "failed_count": "4"
      }
  ],
  "inQueue": [
      {
          "vlan_id": "eth0",
          "q_count": "1"
      },
      {
          "vlan_id": "eth0.273",
          "q_count": "2"
      },
      {
          "vlan_id": "eth0.389",
          "q_count": "1"
      },
      {
          "vlan_id": "eth0.590",
          "q_count": "1"
      },
      {
          "vlan_id": "eth0.620",
          "q_count": "2"
      },
      {
          "vlan_id": "eth0.634",
          "q_count": "2"
      }
  ]
};

export async function getSentCount({formattedStartTime, formattedEndTime, vlanId = null}) {

  let query = `
    SELECT l.vlan_id, COUNT(o.msgid) AS sent_count
    FROM outbox AS o
    JOIN antlabs_log AS l ON l.msg_id = o.msgid
    AND o.created_dtm between '${formattedStartTime}' and '${formattedEndTime}'
  `;

  if (vlanId) {
    query += ` AND l.vlan_id = 'eth0.${vlanId}'`;
  }

  query += " group by l.vlan_id";

  return await runQuery(query);
}

export async function getFailedCount({formattedStartTime, formattedEndTime, vlanId = null}) {

  let query = `
    SELECT l.vlan_id, COUNT(u.msgid) AS failed_count
    FROM unsent AS u
    JOIN antlabs_log AS l ON l.msg_id = u.msgid
    AND u.created_dtm between '${formattedStartTime}' and '${formattedEndTime}'
  `;

  if (vlanId) {
    query += ` AND l.vlan_id = 'eth0.${vlanId}'`;
  }

  query += " group by l.vlan_id";

  return await runQuery(query);
}

export async function getQueueCount({formattedStartTime, formattedEndTime, vlanId = null}) {

  let query = `
    SELECT l.vlan_id, COUNT(q.msgid) AS q_count
    FROM queue AS q
    JOIN antlabs_log AS l ON l.msg_id = q.msgid
    AND q.created_dtm between '${formattedStartTime}' and '${formattedEndTime}'
  `;

  if (vlanId) {
    query += ` AND l.vlan_id = 'eth0.${vlanId}'`;
  }

  query += " group by l.vlan_id";

  return await runQuery(query);
}

export async function getCountryWiseCountOfOutbox({formattedStartTime, formattedEndTime, vlanId = null, countryCodesJson}) {

    const query = `
        WITH json_data AS (
            SELECT json_array_elements('${countryCodesJson}'::json) AS data
        ),
        us_area_codes AS (
            SELECT json_array_elements('${usAreaCodesJson}'::json) AS data
        ),
        canada_area_codes AS (
            SELECT json_array_elements('${canadaAreaCodesJson}'::json) AS data
        ),
        country_codes AS (
            SELECT 
                key AS country_code, 
                value AS country_name
            FROM json_data, json_each_text(data)
        ),
        us_codes AS (
            SELECT 
                key AS area_code, 
                value AS country_name
            FROM us_area_codes, json_each_text(data)
        ),
        canada_codes AS (
            SELECT 
                key AS area_code, 
                value AS country_name
            FROM canada_area_codes, json_each_text(data)
        ),
        sms_data AS (
            SELECT 
                o.mobile_numb,
                CASE 
                    -- Check if the number starts with '1' (US or Canada)
                    WHEN LEFT(o.mobile_numb, 1) = '1' THEN
                        CASE 
                            -- Check if it's a Canadian area code
                            WHEN EXISTS (SELECT 1 FROM canada_codes WHERE area_code = SUBSTRING(o.mobile_numb, 2, 3)) THEN 'Canada (+1)'
                            -- Check if it's a US area code
                            WHEN EXISTS (SELECT 1 FROM us_codes WHERE area_code = SUBSTRING(o.mobile_numb, 2, 3)) THEN 'US (+1)'
                            -- Fallback to country_codes for other numbers starting with '1'
                            WHEN EXISTS (
                                SELECT 1 FROM country_codes 
                                WHERE country_code = LEFT(o.mobile_numb, 4)
                                OR country_code = LEFT(o.mobile_numb, 3)
                                OR country_code = LEFT(o.mobile_numb, 2)
                                OR country_code = LEFT(o.mobile_numb, 1)
                            ) THEN (
                                SELECT country_name 
                                FROM country_codes 
                                WHERE country_code = LEFT(o.mobile_numb, 4)
                                OR country_code = LEFT(o.mobile_numb, 3)
                                OR country_code = LEFT(o.mobile_numb, 2)
                                OR country_code = LEFT(o.mobile_numb, 1)
                                ORDER BY LENGTH(country_code) DESC
                                LIMIT 1
                            )
                            ELSE 'US (+1)'
                        END
                    -- Check if the number starts with '7' (Russia or Kazakhstan)
                    WHEN LEFT(o.mobile_numb, 1) = '7' THEN
                        CASE 
                            -- Check if it's a Kazakhstan area code
                            WHEN SUBSTRING(o.mobile_numb, 2, 3) IN ('700', '701', '702', '705', '706', '707', '708', '709', '747', '750', '751', '760', '761', '762', '763', '764', '771', '775', '776', '777', '778') THEN 'Kazakhstan (+7)'
                            WHEN SUBSTRING(o.mobile_numb, 2, 4) IN ('7172', '7272', '7252', '7212', '7132', '7182', '7242', '7292', '7222', '7232', '7262', '7102', '7142', '7152', '7162', '7302', '7312', '7332', '7362') THEN 'Kazakhstan (+7)'
                            -- Default to Russia for other numbers starting with '7'
                            ELSE 'Russia (+7)'
                        END
                    -- Fallback to country_codes for all other numbers
                    ELSE (
                        SELECT country_name 
                        FROM country_codes 
                        WHERE country_code = LEFT(o.mobile_numb, 4)
                        OR country_code = LEFT(o.mobile_numb, 3)
                        OR country_code = LEFT(o.mobile_numb, 2)
                        OR country_code = LEFT(o.mobile_numb, 1)
                        ORDER BY LENGTH(country_code) DESC
                        LIMIT 1
                    )
                END AS country_name
            FROM outbox AS o
            JOIN antlabs_log AS l ON l.msg_id = o.msgid
            WHERE o.created_dtm BETWEEN '${formattedStartTime}' AND '${formattedEndTime}'
            ${vlanId != null ? `AND l.vlan_id = 'eth0.${vlanId}'` : ''}
        )
        SELECT 
            country_name,
            COUNT(*) AS count_msgs
        FROM sms_data
        GROUP BY country_name
        ORDER BY count_msgs;
    `;

    // console.log(query);

    return await runQuery(query);
}

export async function getCountryWiseCountOfUnsent({formattedStartTime, formattedEndTime, vlanId = null, countryCodesJson}) {

    const query = `
        WITH json_data AS (
            SELECT json_array_elements('${countryCodesJson}'::json) AS data
        ),
        us_area_codes AS (
            SELECT json_array_elements('${usAreaCodesJson}'::json) AS data
        ),
        canada_area_codes AS (
            SELECT json_array_elements('${canadaAreaCodesJson}'::json) AS data
        ),
        country_codes AS (
            SELECT 
                key AS country_code, 
                value AS country_name
            FROM json_data, json_each_text(data)
        ),
        us_codes AS (
            SELECT 
                key AS area_code, 
                value AS country_name
            FROM us_area_codes, json_each_text(data)
        ),
        canada_codes AS (
            SELECT 
                key AS area_code, 
                value AS country_name
            FROM canada_area_codes, json_each_text(data)
        ),
        sms_data AS (
            SELECT 
                o.mobile_numb,
                CASE 
                    -- Check if the number starts with '1' (US or Canada)
                    WHEN LEFT(o.mobile_numb, 1) = '1' THEN
                        CASE 
                            -- Check if it's a Canadian area code
                            WHEN EXISTS (SELECT 1 FROM canada_codes WHERE area_code = SUBSTRING(o.mobile_numb, 2, 3)) THEN 'Canada (+1)'
                            -- Check if it's a US area code
                            WHEN EXISTS (SELECT 1 FROM us_codes WHERE area_code = SUBSTRING(o.mobile_numb, 2, 3)) THEN 'US (+1)'
                            -- Fallback to country_codes for other numbers starting with '1'
                            WHEN EXISTS (
                                SELECT 1 FROM country_codes 
                                WHERE country_code = LEFT(o.mobile_numb, 4)
                                OR country_code = LEFT(o.mobile_numb, 3)
                                OR country_code = LEFT(o.mobile_numb, 2)
                                OR country_code = LEFT(o.mobile_numb, 1)
                            ) THEN (
                                SELECT country_name 
                                FROM country_codes 
                                WHERE country_code = LEFT(o.mobile_numb, 4)
                                OR country_code = LEFT(o.mobile_numb, 3)
                                OR country_code = LEFT(o.mobile_numb, 2)
                                OR country_code = LEFT(o.mobile_numb, 1)
                                ORDER BY LENGTH(country_code) DESC
                                LIMIT 1
                            )
                            ELSE 'US (+1)'
                        END
                    -- Check if the number starts with '7' (Russia or Kazakhstan)
                    WHEN LEFT(o.mobile_numb, 1) = '7' THEN
                        CASE 
                            -- Check if it's a Kazakhstan area code
                            WHEN SUBSTRING(o.mobile_numb, 2, 3) IN ('700', '701', '702', '705', '706', '707', '708', '709', '747', '750', '751', '760', '761', '762', '763', '764', '771', '775', '776', '777', '778') THEN 'Kazakhstan (+7)'
                            WHEN SUBSTRING(o.mobile_numb, 2, 4) IN ('7172', '7272', '7252', '7212', '7132', '7182', '7242', '7292', '7222', '7232', '7262', '7102', '7142', '7152', '7162', '7302', '7312', '7332', '7362') THEN 'Kazakhstan (+7)'
                            -- Default to Russia for other numbers starting with '7'
                            ELSE 'Russia (+7)'
                        END
                    -- Fallback to country_codes for all other numbers
                    ELSE (
                        SELECT country_name 
                        FROM country_codes 
                        WHERE country_code = LEFT(o.mobile_numb, 4)
                        OR country_code = LEFT(o.mobile_numb, 3)
                        OR country_code = LEFT(o.mobile_numb, 2)
                        OR country_code = LEFT(o.mobile_numb, 1)
                        ORDER BY LENGTH(country_code) DESC
                        LIMIT 1
                    )
                END AS country_name
            FROM unsent AS o
            JOIN antlabs_log AS l ON l.msg_id = o.msgid
            WHERE o.created_dtm BETWEEN '${formattedStartTime}' AND '${formattedEndTime}'
            ${vlanId != null ? `AND l.vlan_id = 'eth0.${vlanId}'` : ""}
        )
        SELECT 
            country_name,
            COUNT(*) AS count_msgs
        FROM sms_data
        GROUP BY country_name
        ORDER BY count_msgs;
    `;

    // console.log(query);

    return await runQuery(query);
}

export async function getSMSSummaryUnsent({formattedStartTime, formattedEndTime, vlanId = null}) {

    const query = `
        SELECT
            COUNT(CASE WHEN SUBSTRING(o.mobile_numb, 1, 3) = '968' THEN 1 ELSE NULL END) AS national_count,
            COUNT(CASE WHEN SUBSTRING(o.mobile_numb, 1, 3) != '968' THEN 1 ELSE NULL END) AS international_count
        FROM
            unsent AS o
                JOIN
                    antlabs_log AS l ON l.msg_id = o.msgid
            WHERE
                AND o.created_dtm between '${formattedStartTime}' and '${formattedEndTime}'
                ${vlanId != null ? `AND l.vlan_id = 'eth0.${vlanId}'` : ''}
    `;

    // console.log("------------------------------------------------------------------------------------------------------------------------------");
    // console.log(query);
    // console.log("------------------------------------------------------------------------------------------------------------------------------");

    return await runQuery(query);
}

export async function getSMSSummaryOutbox({formattedStartTime, formattedEndTime, vlanId = null}) {

    const query = `
        SELECT
            COUNT(CASE WHEN SUBSTRING(o.mobile_numb, 1, 3) = '968' THEN 1 ELSE NULL END) AS national_count,
            COUNT(CASE WHEN SUBSTRING(o.mobile_numb, 1, 3) != '968' THEN 1 ELSE NULL END) AS international_count
        FROM
            outbox AS o
                JOIN
                    antlabs_log AS l ON l.msg_id = o.msgid
            WHERE
                AND o.created_dtm between '${formattedStartTime}' and '${formattedEndTime}'
                ${vlanId != null ? `AND l.vlan_id = 'eth0.${vlanId}'` : ''}
    `;

    // console.log("------------------------------------------------------------------------------------------------------------------------------");
    // console.log(query);
    // console.log("------------------------------------------------------------------------------------------------------------------------------");

    return await runQuery(query);
}


async function runQuery(query) {
  const client = await pool.connect();
  console.log("Query Running");
  const result = await client.query(query);
  console.log("Query Run Complete");
  const data = result.rows;
  client.release();
  return data;
}

