import clientPromise from '@/lib/mongodb';
import { ObjectId } from 'mongodb'

export async function GET(request: Request) {

    const { searchParams } = new URL(request.url);
    const id = new ObjectId(searchParams.get('id') ?? '');

    const client = await clientPromise;

    const collection = await client.db('recipe-tracker').collection('recipes');
    const recipe = await collection.find({
        _id: id
    }, {}).toArray();

    return new Response(JSON.stringify(recipe), {
        status: 200,
        headers: {'Content-Type': 'application/json'}
    });
}