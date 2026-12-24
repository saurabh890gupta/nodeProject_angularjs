var passport = require('passport'),FacebookStrategy = require('passport-facebook').Strategy;
var FacebookSchema = require('../Database/schema/facebookSchema');

passport.use(new FacebookStrategy({ 
  clientID: process.env.FACEBOOKCLIENTID, 
  clientSecret: process.env.clientSecret,
  callbackURL: process.env.callbackURL
  },
  function(accessToken, refreshToken, profile, done) {
    FacebookSchema.findOrCreate({name: profile.displayName}, {name: profile.displayName,userid: profile.id}, function(err, user) {
      if (err) { return done(err); }
      done(null, user);
    });
  }
));


module.exports = passport;

