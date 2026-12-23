import {createServer} from 'node:http';

type WatcherControl = {
    start: () => void,
    stop: () => void,
    isActive: () => boolean;
}

export function createControlServer(control: WatcherControl, port: number = 3001) {
    const server = createServer((req, res) => {
        res.setHeader('Content-Type', 'application/json');

        const respond = (statusCode: number, data: object) => {
            res.statusCode = statusCode;
            res.end(JSON.stringify(data));
        };

        if (req.method === 'GET' && req.url === '/status') {
            return respond(200, {active: control.isActive()})
        }

        if (req.method === 'POST' && req.url === '/start') {
            control.start();

            return respond(200, {active: control.isActive()})
        }

        if (req.method === 'POST' && req.url === '/stop') {
            control.stop();

            return respond(200, {active: control.isActive()})
        }

        respond(404, {error: 'Not Found'});
    });

    server.listen(port, '0.0.0.0', () => {
        console.log(`[Control] Listening on port ${port}`)
    })

    return server;
}