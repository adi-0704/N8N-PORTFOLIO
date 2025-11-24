import React from 'react';
import { User, Code, Terminal, Mail, Briefcase, Star, Cpu, Workflow, Plane, Sprout, Database, GraduationCap } from 'lucide-react';
import { NodeData, Connection } from './types';

// Node Dimensions
export const NODE_WIDTH = 240;
export const NODE_HEIGHT = 80;

// Content Components
const AboutOverview = () => (
  <div className="space-y-4 text-sm text-gray-300 leading-relaxed">
    <p>
      I am an <strong>AI Engineer</strong> with strong expertise in artificial intelligence, machine learning, and deep learning.
    </p>
    <p>
      Skilled in building <strong>n8n workflows</strong>, developing AI agents, and integrating APIs. I am adept at problem-solving, collaboration, and delivering efficient automation solutions for complex business needs.
    </p>
    <div className="p-4 bg-gray-800/50 rounded-lg border border-gray-700">
      <h4 className="font-semibold text-white mb-2">Technical Skills</h4>
      <div className="flex flex-wrap gap-2">
        {['n8n', 'Python', 'IoT', 'Deep Learning', 'Machine Learning', 'Data Science', 'Java'].map(tech => (
          <span key={tech} className="px-2 py-1 bg-blue-500/20 text-blue-300 rounded text-xs">
            {tech}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const ExperienceContent = () => (
  <div className="space-y-6 text-sm">
    <div className="relative pl-4 border-l-2 border-gray-700">
        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-green-500"></div>
        <h4 className="text-white font-bold">AI Intern</h4>
        <p className="text-[#50C878] text-xs">Marai School of Technologies | Jul 2025 - Aug 2025</p>
        <ul className="list-disc list-inside text-gray-400 text-xs mt-2 space-y-1">
          <li>Explored AI-driven applications and emerging technologies</li>
          <li>Developed and deployed automated workflows using n8n</li>
          <li>Researched best practices in AI application integration</li>
          <li>Collaborated on prototyping AI solutions for real-world use cases</li>
        </ul>
      </div>

      <div className="relative pl-4 border-l-2 border-gray-700">
        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500"></div>
        <h4 className="text-white font-bold">Sales Executive</h4>
        <p className="text-[#5DA8F8] text-xs">Gmax Electric | Jun 2024 - Jul 2024</p>
        <ul className="list-disc list-inside text-gray-400 text-xs mt-2 space-y-1">
           <li>Generated qualified sales leads through targeted outbound calling</li>
           <li>Identified and pursued new business opportunities in the electrical sector</li>
           <li>Collaborated with sales team to convert leads into revenue-generating clients</li>
        </ul>
      </div>
  </div>
);

const EducationContent = () => (
  <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4">
        <div className="bg-gray-800/30 p-3 rounded border border-gray-700">
            <p className="font-semibold text-white">Delhi Technical Campus</p>
            <p className="text-gray-400 text-xs">B.Tech in Artificial Intelligence and Machine Learning</p>
            <p className="text-gray-500 text-[10px] mt-1">Present</p>
        </div>
        <div className="bg-gray-800/30 p-3 rounded border border-gray-700">
            <p className="font-semibold text-white">IIT Ropar</p>
            <p className="text-gray-400 text-xs">Minor in AI</p>
            <p className="text-gray-500 text-[10px] mt-1">Present</p>
        </div>
         <div className="bg-gray-800/30 p-3 rounded border border-gray-700">
            <p className="font-semibold text-white">Banasthali Public School</p>
            <p className="text-gray-400 text-xs">12th Grade</p>
            <p className="text-gray-500 text-[10px] mt-1">May 2022</p>
        </div>
      </div>
  </div>
);

const AITravelAgentOverview = () => (
  <div className="space-y-4">
    <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 p-4 rounded-lg border border-gray-700 flex items-center justify-center h-32">
       <Plane size={48} className="text-white/80" />
    </div>
    <div className="space-y-2">
      <h4 className="text-white font-semibold">AI Travel Agent</h4>
      <p className="text-gray-300 text-sm">
        An AI-powered travel agent system that collects user preferences to generate personalized itineraries.
      </p>
      <ul className="list-disc list-inside text-gray-400 text-xs space-y-1">
        <li>Implemented user-friendly interface for easy access.</li>
        <li>Integrated email functionality to automatically deliver itineraries.</li>
        <li>Tech Stack: Python, Flask, Machine Learning.</li>
      </ul>
      <a href="https://journey-composer.lovable.app/" target="_blank" rel="noopener noreferrer" className="inline-block mt-2 text-blue-400 text-xs hover:underline">
        View Deployed Project &rarr;
      </a>
    </div>
  </div>
);

const SmartIrrigationOverview = () => (
  <div className="space-y-4">
    <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 p-4 rounded-lg border border-gray-700 flex items-center justify-center h-32">
       <Sprout size={48} className="text-white/80" />
    </div>
    <div className="space-y-2">
      <h4 className="text-white font-semibold">Smart Irrigation System</h4>
      <p className="text-gray-300 text-sm">
        Developed an automated irrigation system that waters soil based on real-time moisture levels.
      </p>
       <ul className="list-disc list-inside text-gray-400 text-xs space-y-1">
        <li>Implemented soil moisture sensors for accurate monitoring.</li>
        <li>Configured microcontroller to control water flow.</li>
        <li>Optimized system for efficient water usage.</li>
      </ul>
    </div>
  </div>
);

const SMART_WASTE_JSON = `{
  "name": "Smart Waste Report Handler (Simple)",
  "nodes": [
    {
      "parameters": {
        "httpMethod": "POST",
        "path": "smartcity-waste-report",
        "options": {
          "responseData": "Report received successfully ✅"
        }
      },
      "id": "037ed921-2006-4e56-b787-1fd2af6f12a8",
      "name": "Webhook (Receive Report)",
      "type": "n8n-nodes-base.webhook",
      "typeVersion": 1,
      "position": [
        0,
        0
      ],
      "webhookId": "725e75f4-80ac-4277-9a29-4ec7e6dd531c"
    },
    {
      "parameters": {
        "operation": "append",
        "documentId": {
          "__rl": true,
          "value": "1YmcOuyHdB5v3u_7ilEWDGSoKoTb5jG9MxYHZ_otAEZ8",
          "mode": "list",
          "cachedResultName": "westsence project ",
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/1YmcOuyHdB5v3u_7ilEWDGSoKoTb5jG9MxYHZ_otAEZ8/edit?usp=drivesdk"
        },
        "sheetName": {
          "__rl": true,
          "value": "gid=0",
          "mode": "list",
          "cachedResultName": "Sheet1",
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/1YmcOuyHdB5v3u_7ilEWDGSoKoTb5jG9MxYHZ_otAEZ8/edit#gid=0"
        },
        "columns": {
          "mappingMode": "defineBelow",
          "value": {
            "Location": "={{ $json.body.location }}",
            "Type": "={{ $json.body.type }}",
            "Description": "={{ $json.body.description }}",
            "Timestamp": "={{ $json.body.timestamp }}",
            "Contect ": "={{ $json.body.contactNumber }}",
            "Email": "={{ $json.body.email }}"
          },
          "matchingColumns": [],
          "schema": [
            {
              "id": "Timestamp",
              "displayName": "Timestamp",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "Location",
              "displayName": "Location",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "Type",
              "displayName": "Type",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "Description",
              "displayName": "Description",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "Status",
              "displayName": "Status",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "Email",
              "displayName": "Email",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true,
              "removed": false
            },
            {
              "id": "Contect ",
              "displayName": "Contect ",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true,
              "removed": false
            }
          ],
          "attemptToConvertTypes": false,
          "convertFieldsToString": false
        },
        "options": {}
      },
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.7,
      "position": [
        240,
        0
      ],
      "id": "46981e93-29c1-422a-a32f-578e76f9f14c",
      "name": "Append row in sheet",
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "eNeO22U2dDUiKO4l",
          "name": "Google Sheets account"
        }
      }
    },
    {
      "parameters": {
        "sendTo": "={{ $json.Email }}",
        "subject": "Thanks for reporting",
        "message": "Thank you for reporting the waste issue. Our Smart City team has received your report and will take action soon",
        "options": {
          "appendAttribution": false
        }
      },
      "type": "n8n-nodes-base.gmail",
      "typeVersion": 2.1,
      "position": [
        448,
        0
      ],
      "id": "34a3862f-190d-4ec5-9127-76d32cd7f938",
      "name": "Send a message",
      "webhookId": "dc95d4d0-a2c5-410b-b4e4-2b8668e3eb84",
      "credentials": {
        "gmailOAuth2": {
          "id": "CyTrBEERbWKKwNKF",
          "name": "Gmail account"
        }
      }
    },
    {
      "parameters": {
        "sendTo": "01818011622@delhitechnicalcampus.ac.in ",
        "subject": "waste detected",
        "message": "=contect number -{{ $('Append row in sheet').item.json['Contect '] }}\\n\\nemail -{{ $('Append row in sheet').item.json.Email }}\\n\\ndescription-{{ $('Append row in sheet').item.json.Description }}\\n\\nlocation-{{ $('Append row in sheet').item.json.Location }}\\n",
        "options": {
          "appendAttribution": false
        }
      },
      "type": "n8n-nodes-base.gmail",
      "typeVersion": 2.1,
      "position": [
        656,
        0
      ],
      "id": "f751c76b-e5db-497b-9161-9b6066d0039b",
      "name": "Send a message1",
      "webhookId": "a9ee9fb8-2d52-4df4-b7ad-4023b20252e2",
      "credentials": {
        "gmailOAuth2": {
          "id": "CyTrBEERbWKKwNKF",
          "name": "Gmail account"
        }
      }
    }
  ],
  "pinData": {},
  "connections": {
    "Webhook (Receive Report)": {
      "main": [
        [
          {
            "node": "Append row in sheet",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Append row in sheet": {
      "main": [
        [
          {
            "node": "Send a message",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Send a message": {
      "main": [
        [
          {
            "node": "Send a message1",
            "type": "main",
            "index": 0
          }
        ]
      ]
    }
  },
  "active": true,
  "settings": {
    "executionOrder": "v1"
  },
  "versionId": "763115ca-b050-4027-8c2c-5a7cba16b572",
  "meta": {
    "templateCredsSetupCompleted": true,
    "instanceId": "3a7fb607901d22b366b8da66a6d4dc0deb09b70b6b71c37dd6ce995561256d28"
  },
  "id": "4PgAhhibQ55cfhT2",
  "tags": []
}`;

const TWITTER_SCRAPER_JSON = `{
  "name": "twiter data scraper",
  "nodes": [
    {
      "parameters": {
        "options": {}
      },
      "type": "@n8n/n8n-nodes-langchain.chatTrigger",
      "typeVersion": 1.3,
      "position": [
        -144,
        0
      ],
      "id": "15a74e4f-ffbe-4a19-b63a-c54c54b2e9f2",
      "name": "When chat message received",
      "webhookId": "6837891f-3897-4b9a-b032-e48b3b867d82"
    },
    {
      "parameters": {
        "url": "https://api.twitterapi.io/twitter/tweet/advanced_search",
        "sendQuery": true,
        "queryParameters": {
          "parameters": [
            {
              "name": "querytype",
              "value": "top"
            },
            {
              "name": "query",
              "value": "={{ $json.chatInput }}"
            }
          ]
        },
        "sendHeaders": true,
        "headerParameters": {
          "parameters": [
            {
              "name": "X-Api-Key",
              "value": "new1_422af10c29b34470a0bc07a58bcfcf72"
            }
          ]
        },
        "options": {
          "pagination": {
            "pagination": {
              "paginationMode": "responseContainsNextURL",
              "nextURL": "=https://api.twitterapi.io/twitter/tweet/advanced_search?cursor={{ $response.body.next_cursor }}",
              "paginationCompleteWhen": "other",
              "completeExpression": "={{ $response.body.has_next_page === false }}",
              "limitPagesFetched": true,
              "maxRequests": 2
            }
          }
        }
      },
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [
        208,
        0
      ],
      "id": "706355ce-4ace-45a9-aae6-4d414ea4ed2f",
      "name": "HTTP Request"
    },
    {
      "parameters": {
        "jsCode": "// Initialize an empty array to collect all tweets\\nlet allTweets = [];\\n\\n// Loop through each input item\\nfor (let item of $input.all()) {\\n  if (item.json.tweets && Array.isArray(item.json.tweets)) {\\n    allTweets = allTweets.concat(item.json.tweets);\\n  }\\n}\\n\\n// Function to format the date in a more human-readable way\\nfunction formatDate(dateString) {\\n  if (!dateString) return '';\\n\\n  try {\\n    const date = new Date(dateString);\\n    return date.toLocaleString('en-US', {\\n      year: 'numeric',\\n      month: 'long',\\n      day: 'numeric',\\n      hour: '2-digit',\\n      minute: '2-digit'\\n    });\\n  } catch (error) {\\n    console.log(\\"Error formatting date:\\", error);\\n    return dateString;\\n  }\\n}\\n\\n// Remove duplicates by tweet ID\\nconst seen = new Set();\\nconst uniqueTweets = [];\\n\\nfor (const tweet of allTweets) {\\n  const id = tweet.id;\\n  if (!seen.has(id)) {\\n    seen.add(id);\\n    uniqueTweets.push(tweet);\\n  }\\n}\\n\\n// Format the cleaned-up tweets\\nconst formattedTweets = uniqueTweets.map(tweet => ({\\n  json: {\\n    tweetId: tweet.id || '',\\n    url: tweet.url || '',\\n    content: tweet.text || '',\\n    likeCount: tweet.likeCount || 0,\\n    retweetCount: tweet.retweetCount || 0,\\n    replyCount: tweet.replyCount || 0,\\n    quoteCount: tweet.quoteCount || 0,\\n    viewCount: tweet.viewCount || 0,\\n    bookmarkCount: tweet.bookmarkCount || 0,\\n    createdAt: formatDate(tweet.createdAt)\\n  }\\n}));\\n\\n// Output all tweets as separate items\\nreturn formattedTweets;"
      },
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        416,
        0
      ],
      "id": "80cc436a-cef0-419d-880a-f713ca4f6985",
      "name": "Code in JavaScript"
    },
    {
      "parameters": {
        "operation": "create",
        "base": {
          "__rl": true,
          "value": "appC0lJBEJI2qf6Xg",
          "mode": "list",
          "cachedResultName": "Twitter Trends 2",
          "cachedResultUrl": "https://airtable.com/appC0lJBEJI2qf6Xg"
        },
        "table": {
          "__rl": true,
          "value": "tblFLagm9peGRkvue",
          "mode": "list",
          "cachedResultName": "Twitter Trends",
          "cachedResultUrl": "https://airtable.com/appC0lJBEJI2qf6Xg/tblFLagm9peGRkvue"
        },
        "columns": {
          "mappingMode": "defineBelow",
          "value": {
            "Likes": "={{ $json.likeCount }}",
            "Retweets": "={{ $json.retweetCount }}",
            "Quotes": "={{ $json.replyCount }}",
            "Views": "={{ $json.viewCount }}",
            "Bookmark Count": "={{ $json.bookmarkCount }}",
            "Tweet ID": "={{ $json.tweetId }}",
            "URL": "={{ $json.url }}",
            "Content": "={{ $json.content }}",
            "Date": "={{ $json.createdAt }}"
          },
          "matchingColumns": [],
          "schema": [
            {
              "id": "Tweet ID",
              "displayName": "Tweet ID",
              "required": false,
              "defaultMatch": false,
              "canBeUsedToMatch": true,
              "display": true,
              "type": "string",
              "readOnly": false,
              "removed": false
            },
            {
              "id": "URL",
              "displayName": "URL",
              "required": false,
              "defaultMatch": false,
              "canBeUsedToMatch": true,
              "display": true,
              "type": "string",
              "readOnly": false,
              "removed": false
            },
            {
              "id": "Content",
              "displayName": "Content",
              "required": false,
              "defaultMatch": false,
              "canBeUsedToMatch": true,
              "display": true,
              "type": "string",
              "readOnly": false,
              "removed": false
            },
            {
              "id": "Likes",
              "displayName": "Likes",
              "required": false,
              "defaultMatch": false,
              "canBeUsedToMatch": true,
              "display": true,
              "type": "number",
              "readOnly": false,
              "removed": false
            },
            {
              "id": "Retweets",
              "displayName": "Retweets",
              "required": false,
              "defaultMatch": false,
              "canBeUsedToMatch": true,
              "display": true,
              "type": "number",
              "readOnly": false,
              "removed": false
            },
            {
              "id": "Quotes",
              "displayName": "Quotes",
              "required": false,
              "defaultMatch": false,
              "canBeUsedToMatch": true,
              "display": true,
              "type": "number",
              "readOnly": false,
              "removed": false
            },
            {
              "id": "Views",
              "displayName": "Views",
              "required": false,
              "defaultMatch": false,
              "canBeUsedToMatch": true,
              "display": true,
              "type": "number",
              "readOnly": false,
              "removed": false
            },
            {
              "id": "Bookmark Count",
              "displayName": "Bookmark Count",
              "required": false,
              "defaultMatch": false,
              "canBeUsedToMatch": true,
              "display": true,
              "type": "number",
              "readOnly": false,
              "removed": false
            },
            {
              "id": "Date",
              "displayName": "Date",
              "required": false,
              "defaultMatch": false,
              "canBeUsedToMatch": true,
              "display": true,
              "type": "string",
              "readOnly": false,
              "removed": false
            }
          ],
          "attemptToConvertTypes": false,
          "convertFieldsToString": false
        },
        "options": {}
      },
      "type": "n8n-nodes-base.airtable",
      "typeVersion": 2.1,
      "position": [
        672,
        0
      ],
      "id": "74433e88-f31b-419b-b1ba-9690a24be35e",
      "name": "Create a record",
      "credentials": {
        "airtableTokenApi": {
          "id": "gsAlk2uIixRxRqJD",
          "name": "Airtable Personal Access Token account"
        }
      }
    }
  ],
  "pinData": {},
  "connections": {
    "When chat message received": {
      "main": [
        [
          {
            "node": "HTTP Request",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "HTTP Request": {
      "main": [
        [
          {
            "node": "Code in JavaScript",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Code in JavaScript": {
      "main": [
        [
          {
            "node": "Create a record",
            "type": "main",
            "index": 0
          }
        ]
      ]
    }
  },
  "active": false,
  "settings": {
    "executionOrder": "v1"
  },
  "versionId": "bbc0894c-5992-42a9-a8bf-b2858e3d53b3",
  "meta": {
    "templateCredsSetupCompleted": true,
    "instanceId": "ba8c619371b33625d6826ed7a32491c11bce93569bac7f8f400b624e0a529023"
  },
  "id": "BXJjYP4JeBtVyCcx",
  "tags": []
}`;

const AI_TRAVEL_JSON = `{
  "name": "FINAL PROJECT AI TRAVEL ASSISTANT",
  "nodes": [
    {
      "parameters": {
        "httpMethod": "POST",
        "path": "e80e04b7-62b8-4ec4-9603-434555a379d6",
        "options": {}
      },
      "type": "n8n-nodes-base.webhook",
      "typeVersion": 2.1,
      "position": [
        0,
        0
      ],
      "id": "08f7056b-37fe-416f-a0fd-8eebfc42294a",
      "name": "Webhook",
      "webhookId": "e80e04b7-62b8-4ec4-9603-434555a379d6"
    },
    {
      "parameters": {
        "promptType": "define",
        "text": "=You are a travel itinerary planning agent.  \\nBased on the user input, create a structured and realistic itinerary.  \\nInclude daily schedules, estimated times, attractions, travel methods, and special tips.\\n\\nOutput format:\\n- Title: Trip Itinerary for [Destination]\\n- Duration: X Days\\n- Budget: ₹ / $\\n- Day-by-Day breakdown with bullet points\\n\\nUser details:\\nDestination: {{ $json.body.trip_details.destination }}\\nCurrent city: {{ $json.body.trip_details.departure_city }}\\nDates: {{ $json.body.trip_details.start_date }}\\nDuration: {{ $json.body.trip_details.duration_days }}\\nBudget: {{ $json.body.preferences.budget_range }}\\nMode of transport:{{ $json.body.preferences.transport_mode }} \\nTotal people: {{ $json.body.trip_details.number_of_travelers }}\\nSpecial preferences:{{ $json.body.preferences.special_requests }} \\n",
        "options": {}
      },
      "type": "@n8n/n8n-nodes-langchain.agent",
      "typeVersion": 2.2,
      "position": [
        208,
        0
      ],
      "id": "a89ddd10-ae9a-4740-a4b7-b0af04d47d09",
      "name": "AI Agent"
    },
    {
      "parameters": {
        "operation": "appendOrUpdate",
        "documentId": {
          "__rl": true,
          "value": "1dqJqXjKH347CnJwGejwKvZ8pAFqctecRfVVwQyeCbZI",
          "mode": "list",
          "cachedResultName": "AI TRAVEL AGGENT",
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/1dqJqXjKH347CnJwGejwKvZ8pAFqctecRfVVwQyeCbZI/edit?usp=drivesdk"
        },
        "sheetName": {
          "__rl": true,
          "value": "gid=0",
          "mode": "list",
          "cachedResultName": "Sheet1",
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/1dqJqXjKH347CnJwGejwKvZ8pAFqctecRfVVwQyeCbZI/edit#gid=0"
        },
        "columns": {
          "mappingMode": "defineBelow",
          "value": {
            "Email": "={{ $('Webhook').item.json.body.personal_details.email_address }}",
            "Destination": "={{ $('Webhook').item.json.body.trip_details.destination }}",
            "Current city": "={{ $('Webhook').item.json.body.trip_details.departure_city }}",
            "Dates": "={{ $('Webhook').item.json.body.trip_details.start_date }}",
            "Duration": "={{ $('Webhook').item.json.body.trip_details.duration_days }}",
            "Budget": "={{ $('Webhook').item.json.body.preferences.budget_range }}",
            "Mode of transport": "={{ $('Webhook').item.json.body.preferences.transport_mode }}",
            "People": "={{ $('Webhook').item.json.body.trip_details.number_of_travelers }}",
            "Preferences": "={{ $('Webhook').item.json.body.preferences.special_requests }}",
            "Itinerary": "={{ $json.output }}"
          },
          "matchingColumns": [
            "Email"
          ],
          "schema": [
            {
              "id": "Destination",
              "displayName": "Destination",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "Current city",
              "displayName": "Current city",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "Dates",
              "displayName": "Dates",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "Duration",
              "displayName": "Duration",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "Budget",
              "displayName": "Budget",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "Mode of transport",
              "displayName": "Mode of transport",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "People",
              "displayName": "People",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "Preferences",
              "displayName": "Preferences",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "Itinerary",
              "displayName": "Itinerary",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "Email",
              "displayName": "Email",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true,
              "removed": false
            }
          ],
          "attemptToConvertTypes": false,
          "convertFieldsToString": false
        },
        "options": {}
      },
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.6,
      "position": [
        592,
        -32
      ],
      "id": "68eadb6a-c646-499e-bc27-03b27feb826b",
      "name": "Append or update row in sheet",
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "ZJWG3BQsRrX8I53O",
          "name": "Google Sheets account"
        }
      }
    },
    {
      "parameters": {
        "sendTo": "={{ $json.Email }}",
        "subject": "Your Custom Travel Itinerary",
        "message": "=Hi {{ $('Webhook').item.json.body.personal_details.full_name }}  Here’s your personalized itinerary:{{ $json.Itinerary }}   Safe travels! ✈️",
        "options": {}
      },
      "type": "n8n-nodes-base.gmail",
      "typeVersion": 2.1,
      "position": [
        800,
        -32
      ],
      "id": "7361b6f0-268d-4124-9cc4-a0c348e38ae4",
      "name": "Send a message",
      "webhookId": "3a302128-7bfa-405b-b0dd-6fcb1f6e8a95",
      "credentials": {
        "gmailOAuth2": {
          "id": "7LAtJnt7X3sf49zQ",
          "name": "Gmail account"
        }
      }
    },
    {
      "parameters": {
        "model": {
          "__rl": true,
          "mode": "list",
          "value": "gpt-4.1-mini"
        },
        "options": {}
      },
      "type": "@n8n/n8n-nodes-langchain.lmChatOpenAi",
      "typeVersion": 1.2,
      "position": [
        80,
        208
      ],
      "id": "86914195-033a-4258-8aaa-c6f18aca0d06",
      "name": "OpenAI Chat Model",
      "credentials": {
        "openAiApi": {
          "id": "teXcXmM8Orn4dPv9",
          "name": "OpenAi account"
        }
      }
    }
  ],
  "pinData": {},
  "connections": {
    "Webhook": {
      "main": [
        [
          {
            "node": "AI Agent",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "AI Agent": {
      "main": [
        [
          {
            "node": "Append or update row in sheet",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Append or update row in sheet": {
      "main": [
        [
          {
            "node": "Send a message",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Send a message": {
      "main": [
        []
      ]
    },
    "OpenAI Chat Model": {
      "ai_languageModel": [
        [
          {
            "node": "AI Agent",
            "type": "ai_languageModel",
            "index": 0
          }
        ]
      ]
    }
  },
  "active": true,
  "settings": {
    "executionOrder": "v1"
  },
  "versionId": "91a4e2c1-e914-4a6d-b11f-9f7dc82e5a2b",
  "meta": {
    "templateCredsSetupCompleted": true,
    "instanceId": "a49535d04190cdd7ebb777c2e8d98412fc03db5cb8970e1ce5dce8514c434665"
  },
  "id": "vMKRFgG35Z5fhtJH",
  "tags": []
}`;

const SmartWasteOverview = () => (
  <div className="space-y-6">
    <div className="p-4 bg-gray-800/50 rounded-lg border border-gray-700">
      <h3 className="text-white font-semibold mb-2 flex items-center gap-2">
        <Workflow size={18} className="text-green-500"/>
        Project Workflow
      </h3>
      <p className="text-gray-300 text-sm leading-relaxed">
        An automated <strong>Smart Waste Report Handler</strong> built with n8n. This system streamlines the process of reporting and tracking waste management issues in a smart city environment.
      </p>
    </div>

    <div className="space-y-4">
      <h4 className="text-white font-semibold text-sm uppercase tracking-wider text-gray-500">Flow Logic</h4>
      <div className="space-y-3">
        <div className="flex gap-3">
           <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center text-red-500 shrink-0 border border-red-500/30">1</div>
           <div>
             <h5 className="text-white font-medium text-sm">Webhook Trigger</h5>
             <p className="text-xs text-gray-400">Receives POST request with report details (Location, Type, Description).</p>
           </div>
        </div>
        <div className="flex gap-3">
           <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-500 shrink-0 border border-green-500/30">2</div>
           <div>
             <h5 className="text-white font-medium text-sm">Google Sheets Logging</h5>
             <p className="text-xs text-gray-400">Appends a new row to the database with timestamp and contact info.</p>
           </div>
        </div>
        <div className="flex gap-3">
           <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500 shrink-0 border border-blue-500/30">3</div>
           <div>
             <h5 className="text-white font-medium text-sm">Notification System</h5>
             <p className="text-xs text-gray-400">Sends confirmation to the reporter and an actionable alert to the admin team via Gmail.</p>
           </div>
        </div>
      </div>
    </div>
  </div>
);

const TwitterScraperOverview = () => (
  <div className="space-y-6">
    <div className="p-4 bg-gray-800/50 rounded-lg border border-gray-700">
      <h3 className="text-white font-semibold mb-2 flex items-center gap-2">
        <Database size={18} className="text-blue-400"/>
        Project Workflow
      </h3>
      <p className="text-gray-300 text-sm leading-relaxed">
        A <strong>Twitter Data Scraper</strong> workflow that automates the collection of tweets based on search queries. It processes raw API data using JavaScript to clean and format it before archiving it into an Airtable database.
      </p>
    </div>

    <div className="space-y-4">
      <h4 className="text-white font-semibold text-sm uppercase tracking-wider text-gray-500">Flow Logic</h4>
      <div className="space-y-3">
        <div className="flex gap-3">
           <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-500 shrink-0 border border-purple-500/30">1</div>
           <div>
             <h5 className="text-white font-medium text-sm">Chat Trigger</h5>
             <p className="text-xs text-gray-400">Initiates the workflow when a specific message or query is received.</p>
           </div>
        </div>
        <div className="flex gap-3">
           <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500 shrink-0 border border-blue-500/30">2</div>
           <div>
             <h5 className="text-white font-medium text-sm">Advanced Search API</h5>
             <p className="text-xs text-gray-400">Queries Twitter API (via RapidAPI/TwitterAPI.io) for top tweets matching the query.</p>
           </div>
        </div>
        <div className="flex gap-3">
           <div className="w-8 h-8 rounded-full bg-yellow-500/20 flex items-center justify-center text-yellow-500 shrink-0 border border-yellow-500/30">3</div>
           <div>
             <h5 className="text-white font-medium text-sm">Data Processing</h5>
             <p className="text-xs text-gray-400">JavaScript node deduplicates tweets and formats dates and metrics.</p>
           </div>
        </div>
        <div className="flex gap-3">
           <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-500 shrink-0 border border-green-500/30">4</div>
           <div>
             <h5 className="text-white font-medium text-sm">Airtable Storage</h5>
             <p className="text-xs text-gray-400">Creates new records with Tweet content, metrics, and URL.</p>
           </div>
        </div>
      </div>
    </div>
  </div>
);

const ContactOverview = () => (
  <div className="space-y-4 text-center py-8">
    <div className="w-16 h-16 bg-pink-500/20 rounded-full flex items-center justify-center mx-auto text-pink-500 mb-4">
      <Mail size={32} />
    </div>
    <h3 className="text-xl text-white font-semibold">Aditya Tyagi</h3>
    <p className="text-gray-400 text-sm">AI Engineer</p>
    
    <div className="flex flex-col gap-3 mt-4 text-sm">
        <a href="mailto:aditya.tyagi1207@gmail.com" className="flex items-center justify-center gap-2 text-gray-300 hover:text-white transition-colors">
            <Mail size={14} /> aditya.tyagi1207@gmail.com
        </a>
        <div className="flex items-center justify-center gap-2 text-gray-300">
             <span>📞 8178022572</span>
        </div>
        <div className="flex justify-center gap-4 mt-2">
            <a href="https://github.com/adi-0704" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">GitHub</a>
            <a href="https://linkedin.com/in/aditya-tyagi-978201312" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">LinkedIn</a>
        </div>
    </div>

    <a href="mailto:aditya.tyagi1207@gmail.com" className="inline-block mt-4 px-6 py-3 bg-pink-600 hover:bg-pink-500 text-white rounded-md transition-colors font-semibold">
      Contact Me
    </a>
  </div>
);

// Graph Data
export const NODES: NodeData[] = [
  {
    id: 'start',
    type: 'start',
    label: 'Aditya Tyagi',
    subLabel: 'AI Engineer',
    icon: User,
    x: 360,
    y: 300,
    content: {
      tabs: [
        { id: 'overview', label: 'Overview', content: <AboutOverview /> },
      ]
    }
  },
  {
    id: 'experience',
    type: 'action',
    label: 'Experience',
    subLabel: 'Internships & Work',
    icon: Briefcase,
    x: 750,
    y: -200,
    content: {
      tabs: [
        { id: 'details', label: 'Details', content: <ExperienceContent /> },
      ]
    }
  },
  {
    id: 'project-ai-travel',
    type: 'action',
    label: 'AI Travel Agent',
    subLabel: 'Python & ML',
    icon: Plane,
    x: 750,
    y: 0,
    content: {
      tabs: [
        { id: 'overview', label: 'Overview', content: <AITravelAgentOverview /> },
        { id: 'code', label: 'Code', content: <pre className="text-gray-400 font-mono text-[10px] whitespace-pre-wrap">{AI_TRAVEL_JSON}</pre> },
      ]
    }
  },
  {
    id: 'project-smart-waste',
    type: 'action',
    label: 'Smart Waste Handler',
    subLabel: 'n8n Automation',
    icon: Workflow,
    x: 750,
    y: 200,
    content: {
      tabs: [
        { id: 'overview', label: 'Overview', content: <SmartWasteOverview /> },
        { id: 'code', label: 'Code', content: <pre className="text-gray-400 font-mono text-[10px] whitespace-pre-wrap">{SMART_WASTE_JSON}</pre> },
        { id: 'preview', label: 'Preview', content: <div className="flex flex-col gap-2"><img src="https://placehold.co/800x450/1e293b/475569?text=Workflow+Screenshot" alt="Workflow Screenshot" className="w-full rounded border border-gray-700" /><p className="text-xs text-gray-500 text-center">n8n Workflow Editor View</p></div> },
      ]
    }
  },
  {
    id: 'project-twitter-scraper',
    type: 'action',
    label: 'Twitter Scraper',
    subLabel: 'Data & Airtable',
    icon: Database,
    x: 750,
    y: 400,
    content: {
      tabs: [
        { id: 'overview', label: 'Overview', content: <TwitterScraperOverview /> },
        { id: 'code', label: 'Code', content: <pre className="text-gray-400 font-mono text-[10px] whitespace-pre-wrap">{TWITTER_SCRAPER_JSON}</pre> },
      ]
    }
  },
  {
    id: 'project-smart-irrigation',
    type: 'action',
    label: 'Smart Irrigation',
    subLabel: 'IoT System',
    icon: Sprout,
    x: 750,
    y: 600,
    content: {
      tabs: [
        { id: 'overview', label: 'Overview', content: <SmartIrrigationOverview /> },
      ]
    }
  },
  {
    id: 'education',
    type: 'action',
    label: 'Education',
    subLabel: 'Academic Background',
    icon: GraduationCap,
    x: 750,
    y: 800,
    content: {
      tabs: [
        { id: 'details', label: 'Details', content: <EducationContent /> },
      ]
    }
  },
  {
    id: 'contact',
    type: 'end',
    label: 'Contact',
    subLabel: 'Get in touch',
    icon: Mail,
    x: 1150,
    y: 300,
    content: {
      tabs: [
        { id: 'overview', label: 'Contact', content: <ContactOverview /> }
      ]
    }
  }
];

export const CONNECTIONS: Connection[] = [
  { id: 'c_exp', source: 'start', target: 'experience' },
  { id: 'c1', source: 'start', target: 'project-ai-travel' },
  { id: 'c2', source: 'start', target: 'project-smart-irrigation' },
  { id: 'c3', source: 'start', target: 'project-smart-waste' },
  { id: 'c_twitter', source: 'start', target: 'project-twitter-scraper' },
  { id: 'c_edu', source: 'start', target: 'education' },
  { id: 'c_exp_end', source: 'experience', target: 'contact' },
  { id: 'c4', source: 'project-ai-travel', target: 'contact' },
  { id: 'c5', source: 'project-smart-irrigation', target: 'contact' },
  { id: 'c6', source: 'project-smart-waste', target: 'contact' },
  { id: 'c7', source: 'project-twitter-scraper', target: 'contact' },
  { id: 'c_edu_end', source: 'education', target: 'contact' },
];