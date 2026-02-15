import json
import os
import time
import random
from flask import Flask, jsonify
from flask_cors import CORS
from apscheduler.schedulers.background import BackgroundScheduler

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend communication

DATA_FILE = os.path.join(os.path.dirname(__file__), 'products.json')

def fetch_marketplace_data():
    """
    Simulated cron job function to 'fetch' data from an external source.
    In this dummy app, it just updates the stock or prices slightly to simulate updates.
    """
    print(f"[{time.strftime('%Y-%m-%d %H:%M:%S')}] Simulated Cron: Fetching new marketplace data...")
    
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, 'r') as f:
            products = json.load(f)
        
        # Simulate price fluctuations and stock updates
        for p in products:
            p['price'] = round(p['price'] * (1 + random.uniform(-0.02, 0.02)), 2)
            p['stock'] = max(0, p['stock'] + random.randint(-2, 5))
        
        with open(DATA_FILE, 'w') as f:
            json.dump(products, f, indent=2)
        
        print(f"[{time.strftime('%Y-%m-%d %H:%M:%S')}] Marketplace data updated.")
    else:
        print(f"[{time.strftime('%Y-%m-%d %H:%M:%S')}] Data file not found. Skipping update.")

# Configure APScheduler to run every 60 seconds (mimicking a cron job)
scheduler = BackgroundScheduler()
scheduler.add_job(func=fetch_marketplace_data, trigger="interval", seconds=60)
scheduler.start()

@app.route('/api/products', methods=['GET'])
def get_products():
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, 'r') as f:
            products = json.load(f)
        return jsonify(products)
    return jsonify({"error": "Data not found"}), 404

@app.route('/api/status', methods=['GET'])
def get_status():
    return jsonify({
        "status": "online",
        "last_sync": time.strftime('%Y-%m-%d %H:%M:%S'),
        "marketplace": "MiniShop v1"
    })

if __name__ == '__main__':
    # Initial fetch on startup
    fetch_marketplace_data()
    
    try:
        app.run(host='0.0.0.0', port=5000, debug=True)
    except (KeyboardInterrupt, SystemExit):
        scheduler.shutdown()
