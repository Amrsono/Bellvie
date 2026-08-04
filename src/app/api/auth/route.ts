import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { username, password } = await req.json();

    if (!username || !password) {
      return NextResponse.json({ error: "Username and password required" }, { status: 400 });
    }

    // Expected format: "AmrSono:Password@26,Ashahid:Ahmed@26"
    const adminUsersEnv = process.env.ADMIN_USERS;
    
    if (!adminUsersEnv) {
      // Fallback for development if env is not set (should be removed in strict production)
      if (process.env.NODE_ENV === 'development') {
        const defaultAdmins = [
          { u: "AmrSono", p: "Password@26" },
          { u: "Ashahid", p: "Ahmed@26" }
        ];
        const isValid = defaultAdmins.some((acc) => acc.u === username && acc.p === password);
        if (isValid) return NextResponse.json({ success: true, user: username });
      }
      
      console.error("ADMIN_USERS environment variable is missing.");
      return NextResponse.json({ error: "Authentication service misconfigured" }, { status: 500 });
    }

    // Parse the ADMIN_USERS string
    const userPairs = adminUsersEnv.split(',').map(pair => pair.trim());
    const validAccounts = userPairs.map(pair => {
      const [u, ...pParts] = pair.split(':');
      return { u, p: pParts.join(':') }; // Re-join in case password has a colon
    });

    const isValid = validAccounts.some((acc) => acc.u === username && acc.p === password);

    if (isValid) {
      return NextResponse.json({ success: true, user: username });
    } else {
      return NextResponse.json({ error: "Invalid Admin Credentials. Access Denied." }, { status: 401 });
    }
  } catch (error) {
    console.error("Auth Error:", error);
    return NextResponse.json({ error: "Authentication error" }, { status: 500 });
  }
}
