import mongoose from 'mongoose'
export async function verifyDemo(){
  if(mongoose.connection.name!=='sportbook_demo')throw Error('Wrong database')
  for(const name of ['Facilities','Bookings','reviews','timeblocks']){
    const c=mongoose.connection.db.collection(name)
    const total=await c.countDocuments()
    const types=(await c.aggregate([{$project:{pairs:{$objectToArray:'$$ROOT'}}},{$unwind:'$pairs'},{$group:{_id:null,types:{$addToSet:{$type:'$pairs.v'}}}}]).toArray())[0]?.types||[]
    console.log(name,total,types)
    if(total<5||!['bool','date','string'].every(t=>types.includes(t))||!types.some(t=>['int','double','long'].includes(t)))throw Error('Incomplete collection '+name)
  }
}
