import requests
import json

keyLightRightRes = requests.put(
    'http://192.168.1.152:9123/elgato/lights', 
    data=json.dumps({
        "numberOfLights": 1,
        "lights": [{
            "on": 1,
            "brightness": 30,
            "temperature": 182
        }]
    }), 
    headers={'Content-Type': 'application/json'}
)

if keyLightRightRes.status_code == 200:
    print('Key Light Right Request successful')
else:
    print('Key Light Right Request failed')



keyLightLeftRes = requests.put(
    'http://192.168.1.174:9123/elgato/lights', 
    data=json.dumps({
        "numberOfLights": 1,
        "lights": [{
            "on": 1,
            "brightness": 30,
            "temperature": 182
        }]
    }), 
    headers={'Content-Type': 'application/json'}
)

if keyLightLeftRes.status_code == 200:
    print('Key Light Left Request successful')
else:
    print('Key Light Left Request failed')