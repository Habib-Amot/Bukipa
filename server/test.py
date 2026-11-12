import requests

page = requests.get("https://smartdroidtips.com/lcd-compatible-models/").text

with open("test.html", "w") as f:
    f.write(page)