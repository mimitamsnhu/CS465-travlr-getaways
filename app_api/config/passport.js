const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const mongoose = require('mongoose');
const User = mongoose.model('User');

passport.use(new LocalStrategy(
  {
    usernameField: 'email' // We use 'email' instead of the default 'username'
  },
  async (username, password, done) => {
    try {
      const user = await User.findOne({ email: username });
      
      // If user not found
      if (!user) {
        return done(null, false, {
          message: 'Incorrect username.'
        });
      }
      
      // If password is not valid
      if (!user.validPassword(password)) {
        return done(null, false, {
          message: 'Incorrect password.'
        });
      }
      
      // If user is validated successfully, return user
      return done(null, user);
    } catch (err) {
      return done(err);
    }
  }
));