import { getCurrentAdmin } from "@/lib/auth/getCurrentAdmin";
import { getSystemStatus } from "@/lib/systemStatus";

export async function GET() {
    const admin = await getCurrentAdmin();

    if (!admin) {
        return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    return Response.json((await getSystemStatus()).status);

}
