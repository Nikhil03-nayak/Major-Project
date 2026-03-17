const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review= require("./review.js");

const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },

  description: String,

  image: {
    // filename: {
    //   type: String,
    //   default: "listingimage",
    // },
    // url: {
    //   type: String,
    //   default:
    //     "https://i.pinimg.com/564x/8a/cf/c0/8acfc0dc8bce0eeca912a63108b3076a.jpg",
    //     set: v =>
    //   v === ""
    //     ? "https://i.pinimg.com/564x/8a/cf/c0/8acfc0dc8bce0eeca912a63108b3076a.jpg"
    //     : v,
    // },
    url:String,
    filename:String,
  },

  price: {
    type: Number,
    required: true,
  },

  location: String,
  country: String,
  reviews:[
    {
      type:Schema.Types.ObjectId,
      ref:"Review",
    },
  ],
  owner:{
    type:Schema.Types.ObjectId,
    ref:"User",
  },
  geometry:{
    type:{
      type:String,
      enum:['Point'],
      required:true
    },
    coordinates:{
      type:[Number],
      required:true
    }
  }
});

listingSchema.post("findOneAndDelete", async(listing)=>{
  if(listing){
    await Review.deleteMany({_id: {$in: listing.reviews}});
  }

});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
