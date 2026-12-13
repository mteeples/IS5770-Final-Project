const passport = require("passport");
const GoogleStrategy = require("passport-google-oidc");
const postgres = require("../app-data-source");
const User = require("../entities/User.entities");
const FedId = require("../entities/FederatedIdentity.entities");
const UserRepo = postgres.getRepository(User);
const FedRepo = postgres.getRepository(FedId);

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env["GOOGLE_CLIENT_ID"],
      clientSecret: process.env["GOOGLE_SECRET"],
      callbackURL: "/oauth2/redirect/google",
      scope: ["profile"],
    },
    async function verify(issuer, profile, cb) {
      try {
        const row = await FedRepo.findOneBy({
          provider: issuer,
          subject: profile.id,
        });
        if (!row) {
          const newUser = UserRepo.create();
          newUser.name = profile.displayName;
          const user = await UserRepo.save(newUser);

          const fedId = FedRepo.create();
          fedId.provider = issuer;
          fedId.subject = profile.id;
          fedId.user = user;
          await FedRepo.save(fedId);

          const signedInUser = {
            id: user.id,
            name: profile.displayName,
          };
          return cb(null, signedInUser);
        } else {
          // If the user exists, log them in
          return cb(null, row.user);
        }
      } catch (err) {
        return cb(err);
      }
    },
  ),
);

passport.serializeUser(function (user, cb) {
  process.nextTick(function () {
    cb(null, { id: user.id, username: user.username, name: user.name });
  });
});

passport.deserializeUser(function (user, cb) {
  process.nextTick(function () {
    return cb(null, user);
  });
});
