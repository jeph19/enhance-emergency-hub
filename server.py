from http.server import HTTPServer, SimpleHTTPRequestHandler

class NoCacheHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

    def log_message(self, format, *args):
        print(format % args)

if __name__ == '__main__':
    server = HTTPServer(('0.0.0.0', 5000), NoCacheHandler)
    print('Serving on port 5000 (no-cache mode)...')
    server.serve_forever()
