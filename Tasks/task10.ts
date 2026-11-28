

const express = require('express')
import type { Request, Response } from 'express'
const app = express()

app.use(express.json())

const PORT: number = 3000

app.get('/', (req: Request, res: Response) => {
    res.send('server is running successfully')
})

app.listen(PORT, () => {
    console.log(`server is running on ${PORT}`);

})

interface Monitor {
    id: string;
    name: string;
    url: string;
    status: "pending" | "online" | "offline";
    createdAt: string;
}

const monitors: Monitor[] = [
    {
        id: "1",
        name: "Monitor 1",
        url: "http://example.com",
        status: "pending",
        createdAt: new Date().toISOString()

    },
    {
        id: "2",
        name: "Monitor 2",
        url: "http://example.com",
        status: "online",
        createdAt: new Date().toISOString()
    },
    {
        id: "3",
        name: "Monitor 3",
        url: "http://example.com",
        status: "offline",
        createdAt: new Date().toISOString()
    }
]


app.post('/api/monitors', (req: Request, res: Response) => {
    if (!req.body || typeof req.body !== "object") {
        return res.status(400).json(
            createResponse(false, null, "Request body is required")
        );
    }
    const { name, url } = req.body;
    if (typeof name !== "string" || typeof url !== "string" || name.trim() === "" || url.trim() === "") {
        return res.status(400).json(
            createResponse(false, null, "Name and URL are required")
        );
    }

    try {
        const newMonitor: Monitor = {
            id: crypto.randomUUID(),
            name: name,
            url: url,
            status: "pending",
            createdAt: new Date().toISOString()
        }
        monitors.push(newMonitor);
        return res.status(201).json(
            createResponse(true, newMonitor, "Monitor created successfully")
        );
    } catch (error) {
        return res.status(500).json(
            createResponse(false, null, "internal server error")
        );
    }
})

// console.log(monitors);

interface APIResponse<T> {
    success: boolean;
    data: T;
    message: string;
}


const createResponse = <T>(success: boolean, data: T, message: string): APIResponse<T> => {
    return { success, data, message }
}

createResponse(true, monitors, "monitors fetched successfully")
createResponse(false, null, "internal server error")
createResponse(true, { id: "1", name: "Monitor 1", url: "http://example.com", status: "pending", createdAt: new Date().toISOString() }, "monitor fetched successfully")
createResponse(false, null, "email and url are required")
