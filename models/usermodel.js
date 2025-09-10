const mongoose = require("mongoose");
const bcrypt = require('bcrypt')
const playerSchema = new mongoose.Schema({
  name: {
    type: String,
    require: true,
  },
  email: {
    type: String,
    require: true,
    unique: true,
  },
  phone: {
    type: String,
    require: true,
    unique: true,
  },
  location: {
    type: String,
    require: true,
  },
  password: {
    type: String,
    require: true,
  },
  createdAt: {
    type: Date,
    default: Date.now(),
  },
});

//securing the password
playerSchema.pre('save',async function(next){
  const person = this
  //if the user is updating the profile the password is not going to bcrypt two time 
  if(!person.isModified('password')) return next()
  try {
//hashing the password
//salt means the difficulty of the password--- gen salt for extra security purpose
const salt = await bcrypt.genSalt(10)
//create the hashing the password
const hashedPassword = await bcrypt.hash(person.password,salt)
//replace the plain password with hash 
person.password = hashedPassword
    next()
  } catch (error) {
    res.status(500).json({message:"internal server error",error})
  }
})

//decodeing the password
playerSchema.methods.comparePassword = async function name(candidatePassword) {
  try {
    const isMatch = await bcrypt.compare(candidatePassword,this.password)
    return isMatch
  } catch (error) {
    res.status(500).json({error})
  }
}

const playerModel = mongoose.model("Player",playerSchema)
module.exports = playerModel