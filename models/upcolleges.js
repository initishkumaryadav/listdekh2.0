const mongo=require("mongoose");
const Schema=mongo.Schema;
const collegeSchema = new Schema({ 
Institute:
{type:String},
AcademicProgram:
{type:String },
Quota:
{type:String },
Round:
{type:String },
SeatType:
{type:String},
Stream:
{type:String },
Gender:
{type:String},
OpeningRank:
{type:Number},
ClosingRank:
{type:Number}},{ collection: 'upcolleges'});
const upcollege=mongo.model("upcollege",collegeSchema);
module.exports=upcollege;