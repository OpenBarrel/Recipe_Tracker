import clientPromise from '@/lib/mongodb';

export async function GET(request: Request) {
    
    const client = await clientPromise;

    const collection = await client.db('recipe-tracker').collection('recipes');
    const recipes = await collection.find({}, {}).toArray();

    return new Response(JSON.stringify(recipes), {
        status: 200,
        headers: {'Content-Type': 'application/json'}
    });
}