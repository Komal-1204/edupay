import re

target_file = r'd:\edu\edu_pay\src\components\pages\admin\Transactions.jsx'

with open(target_file, 'rb') as f:
    content = f.read()

# Replace Tabs with 4 spaces (or should I use 2? JS usually 2 or 4. Let's use 4 to be safe or 2?)
# Actually, the file uses 4 spaces for indentation based on view_file output (lines 17, 18 have 4 spaces).
# But wait, looking closely at view_file output:
# 16: export default function Transactions() {
# 17:     const navigate = useNavigate();
# Line 17 starts with 4 spaces.
# So I will replace \t with 4 spaces.
# Also replace any remaining weird whitespace in className.

cleaned_content = content.replace(b'\t', b'    ')

try:
    text_content = cleaned_content.decode('utf-8')
    
    def normalize_classname(match):
         # Normalize whitespace to single space within className strings
         # match.group(1) is quote, match.group(2) is content
         return 'className=' + match.group(1) + re.sub(r'\s+', ' ', match.group(2)).strip() + match.group(1)
    
    # Regex for className="value" or className='value'
    new_text = re.sub(r'className=([\'\"])((?:(?!\1).)*)\1', normalize_classname, text_content)
    
    final_content = new_text.encode('utf-8')

    if final_content != content:
        print("Fixed tabs/whitespace.")
        with open(target_file, 'wb') as f:
            f.write(final_content)
    else:
        print("No changes needed.")

except Exception as e:
    print(f"Error: {e}")
