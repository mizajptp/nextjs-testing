import { cookies, headers } from "next/headers";

export async function GET() {
    const data = [{
        id:1,
        title:'T-Shirt'
    }];

    const cookieList = cookies();
    const tokenCookie = (await cookieList).get('authToken');
    console.log("token cookie:", tokenCookie);

    return Response.json({data});
}

export async function POST(request:Request) {
    const prod = await request.json();
    const cookieList = cookies();
    const tokenCookie = (await cookieList).get('authToken');
    console.log("token cookie:", tokenCookie);

    const headerList = headers();
    console.log("Authorization", (await headerList).get('Authorization'));

    const data = [{
        id:1,
        title:'T-Shirt',
        prod: prod
    }];

    return Response.json({data});
}