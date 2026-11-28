
interface ServerStatus {
    name: string;
    status: "online" | "offline";
    responseTime: number;
}

const checkServer = async (name: string): Promise<ServerStatus> => {
    if (name.trim() === "") {
        throw new Error("servername is required");
    }
    await new Promise<void>((resolve) => setTimeout(resolve, 1000));
    return { name, status: "online", responseTime: 120 }
}

const main = async () => {
    try {
        let response = await checkServer("Authentication API")
        console.log(response);
    } catch (error) {
        console.log(error);
    }
}

main()