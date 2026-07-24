import os
import requests
from flask import Flask, jsonify, request, render_template
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)

API_KEY = os.environ.get('OWM_API_KEY')
if not API_KEY:
    raise RuntimeError('OWM_API_KEY environment variable is not set')
GEO_URL = 'https://api.openweathermap.org/geo/1.0/direct'
GEO_REV_URL = 'https://api.openweathermap.org/geo/1.0/reverse'
WEATHER_URL = 'https://api.openweathermap.org/data/2.5/weather'
FORECAST_URL = 'https://api.openweathermap.org/data/2.5/forecast'


@app.route('/')
def index():
    return render_template('index.html')


@app.route('/sw.js')
def service_worker():
    with open('static/sw.js', encoding='utf-8') as f:
        return f.read(), 200, {'Content-Type': 'application/javascript'}


@app.route('/api/geo')
def geo():
    q = request.args.get('q')
    if not q:
        return jsonify({'error': 'Missing query parameter'}), 400
    resp = requests.get(GEO_URL, params={'q': q, 'limit': 5, 'appid': API_KEY}, timeout=10)
    data = resp.json()
    if not data:
        resp2 = requests.get(GEO_URL, params={'q': f'{q},IN', 'limit': 5, 'appid': API_KEY}, timeout=10)
        data = resp2.json()
    if not data and q.isascii():
        resp3 = requests.get(GEO_URL, params={'q': f'{q},Andhra Pradesh', 'limit': 5, 'appid': API_KEY}, timeout=10)
        data = resp3.json()
    return jsonify(data)


@app.route('/api/ip-location')
def ip_location():
    try:
        ip = request.headers.get('X-Forwarded-For', request.remote_addr)
        resp = requests.get(f'http://ip-api.com/json/{ip}?fields=status,lat,lon,city,regionName,country,query', timeout=5)
        return jsonify(resp.json())
    except Exception:
        return jsonify({'status': 'fail'}), 502


@app.route('/api/geo-reverse')
def geo_reverse():
    lat = request.args.get('lat')
    lon = request.args.get('lon')
    if not lat or not lon:
        return jsonify({'error': 'Missing lat/lon'}), 400
    resp = requests.get(GEO_REV_URL, params={'lat': lat, 'lon': lon, 'limit': 1, 'appid': API_KEY}, timeout=10)
    return jsonify(resp.json())


@app.route('/api/weather')
def weather():
    lat = request.args.get('lat')
    lon = request.args.get('lon')
    if not lat or not lon:
        return jsonify({'error': 'Missing lat/lon'}), 400
    current = requests.get(WEATHER_URL, params={'lat': lat, 'lon': lon, 'appid': API_KEY, 'units': 'metric'}, timeout=10)
    forecast = requests.get(FORECAST_URL, params={'lat': lat, 'lon': lon, 'appid': API_KEY, 'units': 'metric'}, timeout=10)
    if not current.ok:
        return jsonify({'error': 'Weather fetch failed'}), current.status_code
    if not forecast.ok:
        return jsonify({'error': 'Forecast fetch failed'}), forecast.status_code
    return jsonify({'current': current.json(), 'forecast': forecast.json()})


if __name__ == '__main__':
    port = int(os.environ.get('PORT', 3000))
    app.run(debug=True, host='0.0.0.0', port=port)
