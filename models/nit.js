const mongo=require("mongoose");
const Schema=mongo.Schema;
const collegeSchema = new Schema({ 
Institute:
{type:String},
AcademicProgram:
{type:String },
Quota:
{type:String },
SeatType:
{type:String},
Gender:
{type:String},
OpeningRank:
{type:Number},
ClosingRank:
{type:Number}},{ collection: 'nits'});
const nit=mongo.model("nit",collegeSchema);
module.exports=nit;