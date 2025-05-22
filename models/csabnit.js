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
{type:Number}},{ collection: 'csabnits'});
const csabnit=mongo.model("csabnit",collegeSchema);
module.exports=csabnit;