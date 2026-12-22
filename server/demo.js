import mongoose from 'mongoose'
import bcrypt from 'bcrypt'
import User from './models/Users.js'
import Booking from './models/Bookings.js'
import Facility from './models/Facilities.js'
import {Review,Block} from './admin.js'

// Dedicated demonstration DB only. Never copy live accounts or bookings.
export async function seedDemo(){
  if(mongoose.connection.name!=='sportbook_demo')throw Error('Demo mode requires sportbook_demo')
  const password=process.env.DEMO_PASSWORD
  if(!password||password.length<12||!/[A-Z]/.test(password)||!/[0-9]/.test(password))
    throw Error('Set DEMO_PASSWORD to 12+ characters with an uppercase letter and a digit')
  const email='player@sportbook.test'
  const hash=await bcrypt.hash(password,10)
  for(const [role,address] of [['admin','admin@sportbook.test'],['user',email]]){
    await User.updateOne({email:address},{$setOnInsert:{uname:role==='admin'?'Demo Manager':'Demo Player',email:address,password:hash,phone:'90000000',role}},{upsert:true})
  }
  const marker=mongoose.connection.db.collection('demo_setup')
  if(await marker.findOne({_id:'v1'}))return
  const sites=[
    ['Seeb Pitch','Football','Seeb','23.67,58.19'],
    ['Coast Court','Tennis','Muttrah','23.62,58.56'],
    ['Valley Padel','Padel','Bawshar','23.56,58.40'],
    ['City Pool','Swimming','Muscat','23.61,58.59'],
    ['Harbour Court','Basketball','Seeb','23.63,58.26']
  ]
  const date=i=>new Date(Date.now()+i*86400000).toISOString().slice(0,10)
  const oid=(kind,i)=>new mongoose.Types.ObjectId('6600000000000000000000'+kind+i)
  for(const [i,[name,sportType,wilayat,coordinates]] of sites.entries()){
    const id=oid('a',i), facilityId=String(id),price=10+i
    const create=(model,key,data)=>model.updateOne({_id:key},{$setOnInsert:{...data,isDemo:true}},{upsert:true,runValidators:true})
    await create(Facility,id,{facilityName:name+' (Demo)',sportType,wilayat,coordinates,price,capacity:16,
      address:wilayat+', Oman',description:'Fictional training venue with approximate demo coordinates.',
      image:'/demo-pitch.png',openingTime:'08:00',closingTime:'22:00',status:'Active',
      locationUrl:'https://www.google.com/maps?q='+coordinates})
    const bookingId=oid('b',i)
    await create(Booking,bookingId,{facilityId,email,bookingDate:date(-i-2),startTime:'10:00',duration:1,
      numberOfPlayers:4,totalPrice:price,status:'Completed'})
    await create(Review,oid('c',i),{bookingId:String(bookingId),facilityId,email,author:'Demo Player',
      rating:i%2+4,comment:'Demo feedback for '+name,status:i===4?'Pending':'Approved'})
    await create(Block,oid('d',i),{facilityId,bookingDate:date(i+2),startTime:'11:00',duration:1,reason:'Scheduled maintenance'})
  }
  await marker.insertOne({_id:'v1',createdAt:new Date()})
}
