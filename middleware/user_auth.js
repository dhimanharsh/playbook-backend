const passport = require("passport");
const playerModel = require("../models/usermodel");
const LocalStrategy = require("passport-local").Strategy;

passport.use(
  new LocalStrategy(
    { usernameField: "email", passwordField: "password" }, 
    async (email, password, done) => {
      try {
        const findUser = await playerModel.findOne({ email: email });
        if (!findUser) {
          return done(null, false, { message: "No user found" });
        }

        const isPasswordMatch = await findUser.comparePassword(password)                                                                                                                                                                                                                                                                                                                                                                                                                                                          
        if (!isPasswordMatch) {
          return done(null, false, {  message: "Invalid password" });
        }

        return done(null, findUser);
      } catch (error) {
        return done(error);
      }                                                                                 
    }
  )
);

// Required for persistent login sessions
// passport.serializeUser((user, done) => {
//   done(null, user.id);
// });                                                                                        
// passport.deserializeUser(async (id, done) => {
//   try {
//     const user = await playerModel.findById(id);
//     done(null, user);
//   } catch (error) {
//     done(error);
//   }
// });

module.exports = passport;
