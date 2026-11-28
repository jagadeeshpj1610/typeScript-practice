// task 4 regarding type aliases and interfaces
type Status = "online" | "offline" | "maintenance"

interface Server {
    id: number;
    name: string;
    status: Status;
}

const allServers: Server[] = [
    { id: 1, name: "Authentication Api", status: "online" },
    { id: 2, name: "payment Api", status: "offline" },
    { id: 3, name: "Database Server", status: "maintenance" },
    { id: 4, name: "User Api", status: "online" }
]


const getOnlineServers = (servers: Server[]) => {
    return servers.filter((oneServer) => oneServer.status === "online")
}

console.log(getOnlineServers(allServers))