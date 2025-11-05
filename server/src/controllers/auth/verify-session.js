export const verifySession = (req, res, next) => {
  if (!req.session?.user) {
    return res.redirect("/pages/login");
  }
  next();
};
