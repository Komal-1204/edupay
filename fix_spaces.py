import os
import re

target_file = r'd:\edu\edu_pay\src\components\pages\admin\Transactions.jsx'

print(f"Checking {target_file}...")

with open(target_file, 'rb') as f:
    content = f.read()

# Replace NBSP (0xC2 0xA0 in UTF-8, or 0xA0 in Latin-1 if mixed)
# We assume UTF-8 mostly.
# Common NBSP sequences:
# UTF-8: b'\xc2\xa0'
# Windows-1252: b'\xa0'
# Also replace Zero Width Space: b'\xe2\x80\x8b'

fixed_content = content.replace(b'\xc2\xa0', b' ').replace(b'\xa0', b' ').replace(b'\xe2\x80\x8b', b'')

if content != fixed_content:
    print("Found and fixed invisible characters (NBSP/ZWSP).")
    with open(target_file, 'wb') as f:
        f.write(fixed_content)
    # Re-read for next step
    content = fixed_content
else:
    print("No invisible characters found in binary check.")

# Fallback: maybe they are valid spaces but causing issues?
# Let's read as text and normalize spaces in classNames just in case
try:
    text_content = content.decode('utf-8')
    
    def normalize(match):
         # Normalize whitespace to single space within className strings
         # match.group(1) is quote, match.group(2) is content
         return 'className=' + match.group(1) + re.sub(r'\s+', ' ', match.group(2)) + match.group(1)
    
    # Regex for className="value" or className='value'
    # Use NON-GREEDY match for content: ((?:(?!\1).)*)
    normalized_text = re.sub(r'className=([\'\"])((?:(?!\1).)*)\1', normalize, text_content)
    
    if normalized_text != text_content:
        print("Normalized spaces in classNames.")
        with open(target_file, 'wb') as f:
            f.write(normalized_text.encode('utf-8'))
    else:
         print("No text changes needed.")

except Exception as e:
    print(f"Error decoding/processing text: {e}")
