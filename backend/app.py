from flask import Flask, request, jsonify
from flask_cors import CORS
import requests
from datetime import datetime
import random
import os
import json
import sqlite3
import openpyxl

app = Flask(__name__)
CORS(app)

DB_PATH = os.path.join(os.path.dirname(__file__), 'tracking.db')
CITY_DATA_DIR = os.path.join(os.path.dirname(__file__), 'City_Data')

def init_db():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS shipments (
            tracking_id TEXT PRIMARY KEY,
            utr TEXT,
            amount REAL,
            customer_name TEXT,
            customer_phone TEXT,
            customer_email TEXT,
            booking_date TEXT,
            status TEXT,
            origin_address TEXT,
            destination_address TEXT,
            timeline TEXT
        )
    ''')
    conn.commit()
    conn.close()

# Initialize DB on startup
init_db()

import re

def extract_address_from_excel():
    if not os.path.exists(CITY_DATA_DIR):
        return None

    excel_files = [f for f in os.listdir(CITY_DATA_DIR) if f.endswith('.xlsx')]
    if not excel_files:
        return None
    
    # Shuffle files to try them randomly
    random.shuffle(excel_files)
    
    for chosen_file in excel_files:
        filepath = os.path.join(CITY_DATA_DIR, chosen_file)
        
        try:
            # read_only=True ensures we don't load the whole 60MB file into memory
            wb = openpyxl.load_workbook(filepath, read_only=True, data_only=True)
            sheet = wb.active
            max_row = sheet.max_row
            
            # Don't pick the header row (1)
            if max_row <= 1:
                continue
                
            # Try a few times to get a valid row in this file
            for _ in range(30):
                row_idx = random.randint(2, max_row)
                
                # Using an iterator to quickly jump to the row is more efficient in read_only mode
                row = None
                for i, r in enumerate(sheet.iter_rows(min_row=row_idx, max_row=row_idx, values_only=True)):
                    row = r
                    break
                
                if not row or len(row) < 6:
                    continue
                
                if row[1] and str(row[1]).strip().lower() != 'nan':
                    street = str(row[1]).strip()
                    landmark = ""
                    if row[2] and str(row[2]).strip().lower() != 'nan':
                        landmark = str(row[2]).strip()
                    elif row[3] and str(row[3]).strip().lower() != 'nan':
                        landmark = str(row[3]).strip()
                        
                    # Check for phone numbers or messy names in the address fields
                    # If we find a 10-digit number, skip this row to ensure privacy
                    if re.search(r'\d{9,12}', street) or re.search(r'\d{9,12}', landmark):
                        continue
                        
                    city = str(row[4]).strip() if (row[4] and str(row[4]).strip().lower() != 'nan') else chosen_file.split('.')[0]
                    pin = str(row[5]).strip() if (row[5] and str(row[5]).strip().lower() != 'nan') else "000000"
                    
                    if pin.endswith('.0'):
                        pin = pin[:-2]
                        
                    state = "India"
                    
                    address_parts = [street]
                    if landmark: address_parts.append(landmark)
                    if city: address_parts.append(city)
                    if pin and pin != "000000": address_parts.append(pin)
                    
                    return {
                        "street": street,
                        "landmark": landmark,
                        "city": city,
                        "state": state,
                        "pin": pin,
                        "full_address": ", ".join(address_parts)
                    }
        except Exception as e:
            print(f"Error reading excel {chosen_file}: {e}")
            continue
            
    # Absolute final fallback if ALL files fail
    return {
        "street": "Main Branch",
        "landmark": "City Center",
        "city": "New Delhi",
        "state": "Delhi",
        "pin": "110001",
        "full_address": "Main Branch, City Center, New Delhi, Delhi - 110001"
    }

def recalculate_timeline(booking_date_str, origin_city, destination_city):
    status = "In Transit"
    timeline = []
    
    try:
        dt = datetime.strptime(booking_date_str, "%Y-%m-%d %H:%M:%S")
        days_diff = (datetime.now() - dt).days
        
        timeline.append({"status": "Package Picked Up", "date": dt.strftime("%b %d, %Y"), "time": dt.strftime("%I:%M %p"), "location": origin_city, "completed": True})
        
        if days_diff > 7:
            status = "Delivered"
            timeline.append({"status": "Arrived at Sorting Center", "date": dt.strftime("%b %d, %Y"), "time": "-", "location": "Hub", "completed": True})
            timeline.append({"status": "Out for Delivery", "date": dt.strftime("%b %d, %Y"), "time": "-", "location": destination_city, "completed": True})
            timeline.append({"status": "Delivered", "date": dt.strftime("%b %d, %Y"), "time": "-", "location": destination_city, "completed": True})
        else:
            status = "In Transit" # default for 0-7 days
            timeline.append({"status": "Arrived at Sorting Center", "date": dt.strftime("%b %d, %Y"), "time": "-", "location": "Hub", "completed": True})
            timeline.append({"status": "In Transit to Destination", "date": "-", "time": "-", "location": "En route", "completed": True})
            timeline.append({"status": "Out for Delivery", "date": "-", "time": "-", "location": destination_city, "completed": False})
            timeline.append({"status": "Delivered", "date": "-", "time": "-", "location": destination_city, "completed": False})
            
    except ValueError:
        pass 
        
    return status, timeline

@app.route('/api/track', methods=['POST'])
def track_package():
    data = request.json
    tracking_id = data.get('tracking_id')
    
    if not tracking_id:
        return jsonify({"error": "tracking_id is required"}), 400

    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    # 1. Check if it exists in DB
    cursor.execute("SELECT utr, amount, customer_name, customer_phone, customer_email, booking_date, status, origin_address, destination_address, timeline FROM shipments WHERE tracking_id=?", (tracking_id,))
    row = cursor.fetchone()
    
    if row:
        utr, amount, customer_name, customer_phone, customer_email, booking_date_str, status, origin_json, dest_json, timeline_json = row
        origin = json.loads(origin_json)
        destination = json.loads(dest_json)
        
        # 2. Recalculate 7-day rule on stored data
        new_status, new_timeline = recalculate_timeline(booking_date_str, origin['city'], destination['city'])
        
        if new_status != status:
            cursor.execute("UPDATE shipments SET status=?, timeline=? WHERE tracking_id=?", (new_status, json.dumps(new_timeline), tracking_id))
            conn.commit()
            status = new_status
            timeline = new_timeline
        else:
            timeline = json.loads(timeline_json)
            
        conn.close()
        
        return jsonify({
            "tracking_id": tracking_id,
            "utr": utr,
            "amount": amount,
            "customer_name": customer_name,
            "customer_phone": customer_phone,
            "customer_email": customer_email,
            "booking_date": booking_date_str,
            "status": status,
            "origin": origin,
            "destination": destination,
            "timeline": timeline
        })
    
    # 3. If not in DB, fetch from API
    payload = {"id": tracking_id}
    try:
        response = requests.post("https://pay.ismartpay.co.in/api/payin/public/status", json=payload, timeout=10)
        api_data = response.json()
    except Exception as e:
        conn.close()
        return jsonify({"error": "Failed to connect to tracking API", "details": str(e)}), 500

    if "error" in api_data:
        conn.close()
        return jsonify({"error": "Invalid tracking ID"}), 404

    # 4. Extract data and generate addresses
    date_str = api_data.get("exact_time_completed", "")
    origin = extract_address_from_excel()
    destination = extract_address_from_excel()
    
    status, timeline = recalculate_timeline(date_str, origin['city'], destination['city'])

    utr = api_data.get("utr", "")
    amount = api_data.get("amount", 0)
    c_name = api_data.get("customer_name", "Unknown")
    c_phone = api_data.get("customer_number", "")
    c_email = api_data.get("email", "")
    t_id = api_data.get("order_id", tracking_id)

    # 5. Insert to DB
    cursor.execute('''
        INSERT INTO shipments (tracking_id, utr, amount, customer_name, customer_phone, customer_email, booking_date, status, origin_address, destination_address, timeline)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ''', (t_id, utr, amount, c_name, c_phone, c_email, date_str, status, json.dumps(origin), json.dumps(destination), json.dumps(timeline)))
    
    conn.commit()
    conn.close()

    return jsonify({
        "tracking_id": t_id,
        "utr": utr,
        "amount": amount,
        "customer_name": c_name,
        "customer_phone": c_phone,
        "customer_email": c_email,
        "booking_date": date_str,
        "status": status,
        "origin": origin,
        "destination": destination,
        "timeline": timeline
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)
