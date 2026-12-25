"""Lokal filserver för uppladdningen (bara 127.0.0.1, bara mappen serve/). python3 server.py"""
import http.server, functools, os
class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(s):
        s.send_header('Access-Control-Allow-Origin', 'https://studio.youtube.com')
        s.send_header('Access-Control-Allow-Private-Network', 'true')
        s.send_header('Cache-Control', 'no-store')
        super().end_headers()
    def do_OPTIONS(s): s.send_response(204); s.end_headers()
d = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'serve')
http.server.ThreadingHTTPServer(('127.0.0.1', 8771), functools.partial(H, directory=d)).serve_forever()
