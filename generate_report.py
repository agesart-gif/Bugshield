import json
import collections

with open('src/data/catalogue.ts', 'r') as f:
    content = f.read()

# Extract the JSON array
start = content.find('[')
end = content.rfind(']') + 1
data_str = content[start:end]

# Basic JS to JSON conversion (removing keys quotes if missing, but our script generated valid JSON except keys)
# Actually, the catalogue.ts might just be a JS object. Let's parse it with a quick node script to be safe.
