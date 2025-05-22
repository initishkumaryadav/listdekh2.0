const mongo=require("mongoose");
const Schema=mongo.Schema;
const GFTISchema = new Schema({ 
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
{type:Number},
},{ collection: 'gftis'});
const gfti=mongo.model("gfti",GFTISchema);
module.exports=gfti;