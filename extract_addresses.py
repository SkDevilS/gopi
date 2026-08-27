import os
import pandas as pd
import random
import json
import math

directory = 'backend/City_Data'
all_addresses = []

for filename in os.listdir(directory):
    if filename.endswith(".xlsx"):
        filepath = os.path.join(directory, filename)
        print(f"Processing {filename}...")
        try:
            # Read only columns we care about to save memory
            df = pd.read_excel(filepath, usecols=['CUR_ADDRES', 'CUR_ADDRE1', 'CUR_ADDRE2', 'CUR_CITY', 'CUR_PIN'])
            # Drop rows where CUR_ADDRES is missing
            df = df.dropna(subset=['CUR_ADDRES'])
            # Sample up to 500 rows per file to keep it balanced and fast
            sample_size = min(500, len(df))
            df_sampled = df.sample(n=sample_size)
            
            for _, row in df_sampled.iterrows():
                address_parts = [str(row['CUR_ADDRES'])]
                
                landmark = ""
                if pd.notna(row['CUR_ADDRE1']):
                    address_parts.append(str(row['CUR_ADDRE1']))
                    landmark = str(row['CUR_ADDRE1'])
                if pd.notna(row['CUR_ADDRE2']):
                    address_parts.append(str(row['CUR_ADDRE2']))
                    if not landmark:
                        landmark = str(row['CUR_ADDRE2'])
                
                city = str(row['CUR_CITY']) if pd.notna(row['CUR_CITY']) else filename.split('.')[0]
                pin = str(int(row['CUR_PIN'])) if pd.notna(row['CUR_PIN']) else "000000"
                
                address_parts.append(city)
                address_parts.append(pin)
                
                full_address = ", ".join(address_parts)
                
                all_addresses.append({
                    "street": str(row['CUR_ADDRES']),
                    "landmark": landmark,
                    "city": city,
                    "pin": pin,
                    "full_address": full_address
                })
        except Exception as e:
            print(f"Error processing {filename}: {e}")

with open('backend/addresses.json', 'w') as f:
    json.dump(all_addresses, f)
    
print(f"Successfully extracted {len(all_addresses)} addresses.")
